// Bilingual Web Speech API narrator supporting US/UK English, slow dictation speed & Chinese cues
class EnglishSpeechEngine {
  public accent: 'en-US' | 'en-GB' = 'en-US';
  public speed: 'normal' | 'slow' = 'normal';

  public speakEnglish(text: string, overrideSpeed?: 'normal' | 'slow') {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = this.accent;
      const mode = overrideSpeed ?? this.speed;
      utter.rate = mode === 'slow' ? 0.68 : 0.92;
      utter.pitch = 1.03;

      const voices = window.speechSynthesis.getVoices();
      const targetLang = this.accent.toLowerCase();
      const preferred =
        voices.find((v) => v.lang.toLowerCase() === targetLang && /samantha|alex|daniel|karen|google|natural/i.test(v.name)) ||
        voices.find((v) => v.lang.toLowerCase() === targetLang) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));
      if (preferred) utter.voice = preferred;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore speech synthesis restrictions
    }
  }

  public speakChinese(text: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'zh-CN';
      utter.rate = 0.94;
      utter.pitch = 1.05;
      const voices = window.speechSynthesis.getVoices();
      const zh = voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
      if (zh) utter.voice = zh;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore
    }
  }

  public stop() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export const englishSpeech = new EnglishSpeechEngine();
