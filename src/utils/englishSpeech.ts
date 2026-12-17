import { DEFAULT_SYNC_API_URL } from './cloudSync';

export type SpeechLang = 'en-US' | 'en-GB' | 'zh-CN';

export function buildDirectYoudaoTtsUrl(text: string, lang: SpeechLang): string {
  const cleaned = text.trim().replace(/\s+/g, ' ').slice(0, 240);
  const encoded = encodeURIComponent(cleaned);
  if (lang === 'zh-CN') {
    return `https://dict.youdao.com/dictvoice?audio=${encoded}&le=zh`;
  }
  const type = lang === 'en-GB' ? '1' : '2';
  return `https://dict.youdao.com/dictvoice?audio=${encoded}&type=${type}`;
}

export function buildCloudTtsUrl(text: string, lang: SpeechLang, apiBase = DEFAULT_SYNC_API_URL): string {
  const cleaned = text.trim().replace(/\s+/g, ' ').slice(0, 240);
  return `${apiBase}/api/tts?text=${encodeURIComponent(cleaned)}&lang=${encodeURIComponent(lang)}`;
}

/**
 * Triple-layer China-friendly bilingual pronunciation engine:
 * 1. Primary: Direct Youdao human-voice MP3 (mainland China CDN — instant in WeChat & 4G/5G without VPN,
 *    zero CORS requirement on plain <audio> playback!)
 * 2. Fallback #1: Cloudflare Edge-cached `/api/tts`
 * 3. Fallback #2: Browser Web Speech API (`speechSynthesis`) for completely offline PWA use.
 */
class EnglishSpeechEngine {
  public accent: 'en-US' | 'en-GB' = 'en-US';
  public speed: 'normal' | 'slow' = 'normal';

  private audioEl: HTMLAudioElement | null = null;
  private playToken = 0;
  private pendingResolve: (() => void) | null = null;
  private preloadedUrls = new Set<string>();

  private getAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    if (!this.audioEl) {
      const el = new Audio();
      el.preload = 'auto';
      // Intentionally omit crossOrigin so plain <audio> plays domestic MP3 CDNs without requiring CORS headers
      this.audioEl = el;
    }
    return this.audioEl;
  }

  private settlePending() {
    if (this.pendingResolve) {
      const resolve = this.pendingResolve;
      this.pendingResolve = null;
      resolve();
    }
  }

  /**
   * Silently warm audio cache for upcoming dictation/game items.
   */
  public preload(text: string, lang?: SpeechLang) {
    if (typeof window === 'undefined' || (typeof navigator !== 'undefined' && !navigator.onLine)) return;
    const cleaned = text.trim();
    if (!cleaned) return;
    const targetLang = lang ?? this.accent;
    const url = buildDirectYoudaoTtsUrl(cleaned, targetLang);
    if (this.preloadedUrls.has(url)) return;
    if (this.preloadedUrls.size > 120) this.preloadedUrls.clear();
    this.preloadedUrls.add(url);
    try {
      const pre = new Audio();
      pre.preload = 'auto';
      pre.src = url;
    } catch {
      this.preloadedUrls.delete(url);
    }
  }

  public speakEnglish(text: string, overrideSpeed?: 'normal' | 'slow'): Promise<void> {
    const cleaned = text.trim();
    if (!cleaned || typeof window === 'undefined') return Promise.resolve();
    const mode = overrideSpeed ?? this.speed;
    return this.playWithFallback(cleaned, this.accent, mode);
  }

  public speakChinese(text: string): Promise<void> {
    const cleaned = text.trim();
    if (!cleaned || typeof window === 'undefined') return Promise.resolve();
    return this.playWithFallback(cleaned, 'zh-CN', 'normal');
  }

  private playAudioUrl(
    audio: HTMLAudioElement,
    url: string,
    playbackRate: number,
    token: number,
    timeoutMs: number
  ): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      if (token !== this.playToken) {
        resolve(true); // canceled cleanly, do not trigger fallback
        return;
      }
      let settled = false;
      const finish = (ok: boolean) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        audio.onended = null;
        audio.onerror = null;
        audio.onplaying = null;
        if (this.pendingResolve === cancelHook) this.pendingResolve = null;
        resolve(ok);
      };
      const cancelHook = () => finish(true);
      this.pendingResolve = cancelHook;

      audio.onended = () => finish(true);
      audio.onerror = () => finish(false);
      audio.onplaying = () => window.clearTimeout(timer);

      const timer = window.setTimeout(() => {
        try {
          audio.pause();
        } catch {
          // ignore
        }
        finish(false);
      }, timeoutMs);

      try {
        if (audio.src !== url) {
          audio.src = url;
        } else {
          audio.currentTime = 0;
        }
        audio.playbackRate = playbackRate;
        const audioWithPitch = audio as HTMLAudioElement & {
          preservesPitch?: boolean;
          webkitPreservesPitch?: boolean;
        };
        audioWithPitch.preservesPitch = true;
        audioWithPitch.webkitPreservesPitch = true;

        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => finish(false));
        }
      } catch {
        finish(false);
      }
    });
  }

  private async playWithFallback(text: string, lang: SpeechLang, mode: 'normal' | 'slow'): Promise<void> {
    this.stop();
    const token = ++this.playToken;

    const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const audio = this.getAudio();
    const playbackRate = mode === 'slow' ? 0.72 : 1.0;

    if (!isOffline && audio) {
      // Layer 1: Direct Youdao MP3 (works in mainland China WeChat & 5G without VPN!)
      const directOk = await this.playAudioUrl(audio, buildDirectYoudaoTtsUrl(text, lang), playbackRate, token, 2800);
      if (directOk || token !== this.playToken) return;

      // Layer 2: Cloudflare Edge-cached `/api/tts` backup
      const cloudOk = await this.playAudioUrl(audio, buildCloudTtsUrl(text, lang), playbackRate, token, 2500);
      if (cloudOk || token !== this.playToken) return;
    }

    // Layer 3: Local Web Speech API fallback (works completely offline)
    await this.speakViaWebSpeech(text, lang, mode, token);
  }

  private speakViaWebSpeech(
    text: string,
    lang: SpeechLang,
    mode: 'normal' | 'slow',
    token: number
  ): Promise<void> {
    if (token !== this.playToken) return Promise.resolve();
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return Promise.resolve();

    return new Promise<void>((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(safetyTimer);
        if (this.pendingResolve === done) this.pendingResolve = null;
        resolve();
      };
      this.pendingResolve = done;

      const estimatedMs = Math.max(2500, Math.min(12000, text.length * 140 + 2000));
      const safetyTimer = window.setTimeout(done, estimatedMs);

      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang;
        utter.rate = lang === 'zh-CN' ? 0.94 : mode === 'slow' ? 0.68 : 0.92;
        utter.pitch = 1.03;

        const voices = window.speechSynthesis.getVoices();
        const targetLang = lang.toLowerCase();
        const preferred =
          lang === 'zh-CN'
            ? voices.find((v) => v.lang.toLowerCase().startsWith('zh'))
            : voices.find(
                (v) =>
                  v.lang.toLowerCase() === targetLang &&
                  /samantha|alex|daniel|karen|google|natural/i.test(v.name)
              ) ||
              voices.find((v) => v.lang.toLowerCase() === targetLang) ||
              voices.find((v) => v.lang.toLowerCase().startsWith('en'));

        if (preferred) utter.voice = preferred;
        utter.onend = done;
        utter.onerror = done;
        window.speechSynthesis.speak(utter);
      } catch {
        done();
      }
    });
  }

  public stop() {
    this.playToken += 1;
    if (this.audioEl) {
      try {
        this.audioEl.onended = null;
        this.audioEl.onerror = null;
        this.audioEl.onplaying = null;
        this.audioEl.pause();
        this.audioEl.currentTime = 0;
      } catch {
        // ignore
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    this.settlePending();
  }
}

export const englishSpeech = new EnglishSpeechEngine();
