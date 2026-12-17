import { DEFAULT_SYNC_API_URL } from './cloudSync';

export type SpeechLang = 'en-US' | 'en-GB' | 'zh-CN';

export function buildCloudTtsUrl(text: string, lang: SpeechLang, apiBase = DEFAULT_SYNC_API_URL): string {
  const cleaned = text.trim().replace(/\s+/g, ' ').slice(0, 240);
  return `${apiBase}/api/tts?text=${encodeURIComponent(cleaned)}&lang=${encodeURIComponent(lang)}`;
}

/**
 * Dual-layer bilingual pronunciation engine:
 * 1. Primary: Real human-voice MP3 audio via Cloudflare Edge-cached `/api/tts`
 *    (reliable on iPhone Safari, iPad, Android, AND WeChat built-in browser!)
 * 2. Automatic silent fallback: Browser Web Speech API (`speechSynthesis`) when offline or blocked.
 * All speak methods return a Promise that resolves cleanly when speech ends or is canceled.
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
      el.crossOrigin = 'anonymous';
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
   * Silently warm browser + Cloudflare edge cache for upcoming dictation/game items.
   */
  public preload(text: string, lang?: SpeechLang) {
    if (typeof window === 'undefined' || (typeof navigator !== 'undefined' && !navigator.onLine)) return;
    const cleaned = text.trim();
    if (!cleaned) return;
    const targetLang = lang ?? this.accent;
    const url = buildCloudTtsUrl(cleaned, targetLang);
    if (this.preloadedUrls.has(url)) return;
    if (this.preloadedUrls.size > 120) this.preloadedUrls.clear();
    this.preloadedUrls.add(url);
    fetch(url, { mode: 'cors', cache: 'force-cache' }).catch(() => {
      this.preloadedUrls.delete(url);
    });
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

  private playWithFallback(text: string, lang: SpeechLang, mode: 'normal' | 'slow'): Promise<void> {
    this.stop();
    const token = ++this.playToken;

    const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const audio = this.getAudio();

    if (isOffline || !audio) {
      return this.speakViaWebSpeech(text, lang, mode, token);
    }

    return new Promise<void>((resolve) => {
      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        clearTimers();
        if (this.pendingResolve === done) this.pendingResolve = null;
        resolve();
      };
      this.pendingResolve = done;

      let loadTimeoutId: number | null = null;
      const clearTimers = () => {
        if (loadTimeoutId !== null) {
          window.clearTimeout(loadTimeoutId);
          loadTimeoutId = null;
        }
        audio.onended = null;
        audio.onerror = null;
        audio.onplaying = null;
      };

      const fallbackToSystem = () => {
        if (finished || token !== this.playToken) {
          done();
          return;
        }
        clearTimers();
        try {
          audio.pause();
        } catch {
          // ignore
        }
        void this.speakViaWebSpeech(text, lang, mode, token).then(done);
      };

      const url = buildCloudTtsUrl(text, lang);
      const playbackRate = mode === 'slow' ? 0.72 : 1.0;

      audio.onended = () => done();
      audio.onerror = () => fallbackToSystem();
      audio.onplaying = () => {
        if (loadTimeoutId !== null) {
          window.clearTimeout(loadTimeoutId);
          loadTimeoutId = null;
        }
      };

      // If cloud audio stalls > 3.2s on flaky mobile network, fall back immediately to local TTS
      loadTimeoutId = window.setTimeout(() => {
        fallbackToSystem();
      }, 3200);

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
          playPromise.catch(() => {
            fallbackToSystem();
          });
        }
      } catch {
        fallbackToSystem();
      }
    });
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

      // Guard against browser speechSynthesis never firing onend on some iOS versions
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
