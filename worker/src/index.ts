interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<{ success: boolean; meta?: { changes?: number } }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  DB: D1Database;
  ASSETS?: Fetcher;
}

interface SyncRow {
  sync_key_hash: string;
  state_json: string;
  version: number;
  updated_at: string;
  created_at: string;
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}

interface CacheStorageDefault {
  default: Cache;
}

const MAX_PAYLOAD_BYTES = 512 * 1024; // 512 KB cap per family state
const MAX_TTS_TEXT_LEN = 240;

const ALLOWED_ORIGINS = new Set([
  'https://meow.thebesttools.net',
  'https://meow-sync.thebesttools.net',
  'https://fugangcui.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173'
]);

function corsHeaders(request: Request): Headers {
  const headers = new Headers();
  const origin = request.headers.get('Origin') ?? '';
  if (ALLOWED_ORIGINS.has(origin)) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Vary', 'Origin');
  } else if (!origin) {
    headers.set('Access-Control-Allow-Origin', '*');
  }
  headers.set('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  headers.set('Access-Control-Allow-Headers', 'Content-Type, X-Sync-Code');
  headers.set('Access-Control-Max-Age', '86400');
  return headers;
}

function jsonResponse(request: Request, data: unknown, status = 200): Response {
  const headers = corsHeaders(request);
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  return new Response(JSON.stringify(data), { status, headers });
}

function normalizeSyncCode(raw: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, '');
  if (cleaned.length < 6 || cleaned.length > 48) return null;
  if (!/^[A-Z0-9_-]+$/.test(cleaned)) return null;
  return cleaned;
}

async function hashSyncCode(code: string): Promise<string> {
  const encoded = new TextEncoder().encode(`meow-english-v1:${code}`);
  const buf = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function isValidPersistedState(state: unknown): state is { profiles: unknown[]; activeProfileId: string } {
  if (!state || typeof state !== 'object') return false;
  const obj = state as Record<string, unknown>;
  return Array.isArray(obj.profiles) && obj.profiles.length > 0 && typeof obj.activeProfileId === 'string';
}

async function fetchUpstreamAudio(
  url: string
): Promise<{ body: ArrayBuffer; contentType: string } | null> {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
        Accept: 'audio/mpeg, audio/*;q=0.9, */*;q=0.5'
      }
    });
    if (!res.ok) return null;
    const ct = res.headers.get('Content-Type') ?? 'audio/mpeg';
    if (!ct.toLowerCase().includes('audio') && !ct.toLowerCase().includes('octet-stream')) return null;
    const buf = await res.arrayBuffer();
    if (buf.byteLength < 200) return null;
    return { body: buf, contentType: 'audio/mpeg' };
  } catch {
    return null;
  }
}

async function handleTtsRequest(request: Request, url: URL, ctx: ExecutionContext): Promise<Response> {
  const rawText = (url.searchParams.get('text') ?? '').trim().replace(/\s+/g, ' ');
  if (!rawText || rawText.length > MAX_TTS_TEXT_LEN) {
    return jsonResponse(request, { error: 'text must be 1..240 chars' }, 400);
  }

  const rawLang = (url.searchParams.get('lang') ?? 'en-US').trim();
  const lang = rawLang === 'en-GB' || rawLang === 'zh-CN' ? rawLang : 'en-US';

  const cache = (caches as unknown as CacheStorageDefault).default;
  const cacheKey = new Request(
    `https://tts-cache.meow-english.local/v1?lang=${encodeURIComponent(lang)}&text=${encodeURIComponent(rawText)}`,
    { method: 'GET' }
  );

  const cached = await cache.match(cacheKey);
  if (cached) {
    const hitHeaders = new Headers(cached.headers);
    hitHeaders.set('Access-Control-Allow-Origin', '*');
    hitHeaders.set('X-TTS-Cache', 'HIT');
    return new Response(cached.body, { status: 200, headers: hitHeaders });
  }

  const encoded = encodeURIComponent(rawText);
  const youdaoUrl =
    lang === 'zh-CN'
      ? `https://dict.youdao.com/dictvoice?audio=${encoded}&le=zh`
      : `https://dict.youdao.com/dictvoice?audio=${encoded}&type=${lang === 'en-GB' ? '1' : '2'}`;
  const googleUrl = `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=${encodeURIComponent(lang)}&q=${encoded}`;

  let source = 'youdao';
  let audio = await fetchUpstreamAudio(youdaoUrl);
  if (!audio) {
    source = 'google';
    audio = await fetchUpstreamAudio(googleUrl);
  }

  if (!audio) {
    return jsonResponse(request, { error: 'TTS upstream unavailable' }, 502);
  }

  const headers = new Headers({
    'Content-Type': audio.contentType,
    'Content-Length': String(audio.body.byteLength),
    'Cache-Control': 'public, max-age=2592000, immutable',
    'Access-Control-Allow-Origin': '*',
    'Accept-Ranges': 'bytes',
    'X-TTS-Source': source,
    'X-TTS-Cache': 'MISS'
  });

  const resp = new Response(audio.body, { status: 200, headers });
  ctx.waitUntil(cache.put(cacheKey, resp.clone()));
  return resp;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    const url = new URL(request.url);

    if (url.pathname === '/health' && request.method === 'GET') {
      return jsonResponse(request, {
        ok: true,
        service: 'meow-english-sync',
        region: 'APAC-D1',
        features: ['sync-d1', 'tts-edge-cache'],
        timestamp: new Date().toISOString()
      });
    }

    if (url.pathname === '/api/tts' && request.method === 'GET') {
      return handleTtsRequest(request, url, ctx);
    }

    if (url.pathname !== '/api/sync') {
      if (env.ASSETS) {
        return env.ASSETS.fetch(request);
      }
      return jsonResponse(request, { error: 'Not found' }, 404);
    }

    const syncCode = normalizeSyncCode(request.headers.get('X-Sync-Code'));
    if (!syncCode) {
      return jsonResponse(
        request,
        { error: '同步码格式不正确（请使用 6~48 位字母、数字或短横线）' },
        400
      );
    }

    const keyHash = await hashSyncCode(syncCode);

    // ===== GET /api/sync: 拉取云端家庭学习数据 =====
    if (request.method === 'GET') {
      const row = await env.DB.prepare(
        'SELECT sync_key_hash, state_json, version, updated_at, created_at FROM family_sync_states WHERE sync_key_hash = ?'
      )
        .bind(keyHash)
        .first<SyncRow>();

      if (!row) {
        return jsonResponse(request, { exists: false, version: 0 });
      }

      try {
        const state = JSON.parse(row.state_json);
        return jsonResponse(request, {
          exists: true,
          version: row.version,
          updatedAt: row.updated_at,
          state
        });
      } catch {
        return jsonResponse(request, { error: 'Cloud state corrupted' }, 500);
      }
    }

    // ===== PUT /api/sync: 乐观锁写入家庭学习数据 =====
    if (request.method === 'PUT') {
      const rawText = await request.text();
      if (new TextEncoder().encode(rawText).byteLength > MAX_PAYLOAD_BYTES) {
        return jsonResponse(request, { error: '数据体积超出 512KB 上限' }, 413);
      }

      let body: { state?: unknown; baseVersion?: number };
      try {
        body = JSON.parse(rawText);
      } catch {
        return jsonResponse(request, { error: '无效的 JSON 请求体' }, 400);
      }

      if (!isValidPersistedState(body.state)) {
        return jsonResponse(request, { error: '无效的学习进度数据结构' }, 400);
      }

      const now = new Date().toISOString();
      const stateJson = JSON.stringify(body.state);
      const baseVersion = typeof body.baseVersion === 'number' ? body.baseVersion : undefined;

      const existing = await env.DB.prepare(
        'SELECT sync_key_hash, state_json, version, updated_at, created_at FROM family_sync_states WHERE sync_key_hash = ?'
      )
        .bind(keyHash)
        .first<SyncRow>();

      if (!existing) {
        await env.DB.prepare(
          'INSERT INTO family_sync_states (sync_key_hash, state_json, version, updated_at, created_at) VALUES (?, ?, 1, ?, ?)'
        )
          .bind(keyHash, stateJson, now, now)
          .run();

        return jsonResponse(request, {
          ok: true,
          version: 1,
          updatedAt: now
        });
      }

      // Optimistic concurrency check: if another device saved a newer version, return 409 + remote state for smart merge!
      if (baseVersion !== undefined && existing.version > baseVersion) {
        let remoteState: unknown = null;
        try {
          remoteState = JSON.parse(existing.state_json);
        } catch {
          remoteState = null;
        }
        return jsonResponse(
          request,
          {
            conflict: true,
            version: existing.version,
            updatedAt: existing.updated_at,
            state: remoteState
          },
          409
        );
      }

      const nextVersion = existing.version + 1;
      const updateRes = await env.DB.prepare(
        'UPDATE family_sync_states SET state_json = ?, version = ?, updated_at = ? WHERE sync_key_hash = ? AND version = ?'
      )
        .bind(stateJson, nextVersion, now, keyHash, existing.version)
        .run();

      if ((updateRes.meta?.changes ?? 0) === 0) {
        const latest = await env.DB.prepare(
          'SELECT state_json, version, updated_at FROM family_sync_states WHERE sync_key_hash = ?'
        )
          .bind(keyHash)
          .first<{ state_json: string; version: number; updated_at: string }>();
        return jsonResponse(
          request,
          {
            conflict: true,
            version: latest?.version ?? existing.version,
            updatedAt: latest?.updated_at ?? existing.updated_at,
            state: latest ? JSON.parse(latest.state_json) : null
          },
          409
        );
      }

      return jsonResponse(request, {
        ok: true,
        version: nextVersion,
        updatedAt: now
      });
    }

    return jsonResponse(request, { error: 'Method not allowed' }, 405);
  }
};
