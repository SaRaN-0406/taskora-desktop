import { useCallback, useRef, useEffect } from 'react';

interface SpeechOptions {
  enabled?: boolean;
  minCooldownSeconds?: number;
  rate?: number;
}

export function useSpeechSynthesis(options: SpeechOptions = {}) {
  const { enabled = true, minCooldownSeconds = 2.2, rate = 1.22 } = options;
  const lastSpokenTextRef = useRef<string>('');
  const lastSpokenTimeRef = useRef<number>(0);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  // Load and cache voices
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const updateVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v && v.length > 0) {
        voicesRef.current = v;
      }
    };

    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  const speak = useCallback(
    (text: string, force = false) => {
      if (!enabled || !('speechSynthesis' in window)) return;
      if (!text || text.trim() === '') return;

      const now = Date.now();
      const timeSinceLast = (now - lastSpokenTimeRef.current) / 1000;

      // Avoid repeating identical text rapidly unless forced or cooldown has elapsed
      if (!force && text === lastSpokenTextRef.current && timeSinceLast < minCooldownSeconds) {
        return;
      }

      // If text changed, allow with brief 0.35s gap to avoid overlapping sentences
      if (!force && text !== lastSpokenTextRef.current && timeSinceLast < 0.35) {
        return;
      }

      try {
        // Cancel current utterance and resume engine to avoid Chrome idle pauses
        window.speechSynthesis.cancel();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = rate;
        utterance.pitch = 1.0;

        // Select clear English natural voice
        const voices = voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(
          v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Jenny') || v.name.includes('Female'))
        ) || voices.find(v => v.lang.startsWith('en'));

        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        lastSpokenTextRef.current = text;
        lastSpokenTimeRef.current = now;

        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.warn('Speech synthesis playback error:', e);
      }
    },
    [enabled, minCooldownSeconds, rate]
  );

  const cancel = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  return { speak, cancel };
}
