import { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import { YogaPose } from '../types';

export interface VoiceCommandHandlers {
  onStartPose?: (poseId: string) => void;
  onNextPose?: () => void;
  onPrevPose?: () => void;
  onSetTimer?: (seconds: number) => void;
  onPauseTimer?: () => void;
  onResumeTimer?: () => void;
  onResetTimer?: () => void;
  onStopSession?: () => void;
  onQueryPosture?: () => void;
  onEnableAutoDetect?: () => void;
  onDisableAutoDetect?: () => void;
  onToggleAutoDetect?: () => void;
  onQueryCurrentPose?: () => void;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Dynamically generate globally length-sorted phonetic aliases for all asanas
function buildSortedAsanaKeywords(poses: YogaPose[]): { id: string; keyword: string; regex: RegExp }[] {
  const entries: { id: string; keyword: string; regex: RegExp }[] = [];
  const seen = new Set<string>();

  const addKeyword = (id: string, kw: string) => {
    const normalized = kw.toLowerCase().trim();
    if (!normalized || normalized.length < 3) return;
    const dedupKey = `${id}::${normalized}`;
    if (seen.has(dedupKey)) return;
    seen.add(dedupKey);
    entries.push({
      id,
      keyword: normalized,
      regex: new RegExp(`(?:^|\\b)${escapeRegExp(normalized)}(?:\\b|$)`, 'i')
    });
  };

  for (const pose of poses) {
    const en = pose.name.toLowerCase();
    const sa = pose.sanskritName.toLowerCase();
    const rawId = pose.id.replace(/_/g, ' ');

    addKeyword(pose.id, en);
    addKeyword(pose.id, sa);
    addKeyword(pose.id, rawId);
    addKeyword(pose.id, en.replace(/\s+pose$/i, ''));
    addKeyword(pose.id, en.replace(/\s+pose$/i, '') + ' asana');
    addKeyword(pose.id, en + ' asana');
    addKeyword(pose.id, sa + ' asana');
    addKeyword(pose.id, rawId + ' asana');

    // Roman numeral replacements (match longest numeral first so iii doesn't turn into i+ii)
    const replaceRomanNum = (text: string) => {
      if (/\biii\b/.test(text)) {
        return [text.replace(/\biii\b/g, '3'), text.replace(/\biii\b/g, 'three')];
      }
      if (/\bii\b/.test(text)) {
        return [text.replace(/\bii\b/g, '2'), text.replace(/\bii\b/g, 'two')];
      }
      if (/\bi\b/.test(text)) {
        return [text.replace(/\bi\b/g, '1'), text.replace(/\bi\b/g, 'one')];
      }
      return [];
    };

    for (const variant of replaceRomanNum(en)) addKeyword(pose.id, variant);
    for (const variant of replaceRomanNum(sa)) addKeyword(pose.id, variant);

    // Common nicknames
    if (pose.id === 'adho_mukha_svanasana') {
      addKeyword(pose.id, 'downward dog');
      addKeyword(pose.id, 'down dog');
      addKeyword(pose.id, 'downward facing dog');
    } else if (pose.id === 'vrikshasana') {
      addKeyword(pose.id, 'tree');
      addKeyword(pose.id, 'tree pose');
      addKeyword(pose.id, 'tree asana');
    } else if (pose.id === 'bhujangasana') {
      addKeyword(pose.id, 'cobra');
      addKeyword(pose.id, 'cobra pose');
      addKeyword(pose.id, 'cobra asana');
    } else if (pose.id === 'balasana') {
      addKeyword(pose.id, "child's pose");
      addKeyword(pose.id, 'child pose');
      addKeyword(pose.id, 'child asana');
    } else if (pose.id === 'phalakasana') {
      addKeyword(pose.id, 'plank');
      addKeyword(pose.id, 'plank pose');
      addKeyword(pose.id, 'plank asana');
    } else if (pose.id === 'chaturanga_dandasana') {
      addKeyword(pose.id, 'chaturanga');
      addKeyword(pose.id, 'four limbed staff');
    } else if (pose.id === 'savasana') {
      addKeyword(pose.id, 'corpse pose');
      addKeyword(pose.id, 'shavasana');
      addKeyword(pose.id, 'corpse asana');
    } else if (pose.id === 'marjariasana') {
      addKeyword(pose.id, 'cat pose');
      addKeyword(pose.id, 'cat asana');
    } else if (pose.id === 'bitilasana') {
      addKeyword(pose.id, 'cow pose');
      addKeyword(pose.id, 'cow asana');
    } else if (pose.id === 'malasana') {
      addKeyword(pose.id, 'garland pose');
      addKeyword(pose.id, 'squat pose');
      addKeyword(pose.id, 'malasana');
    } else if (pose.id === 'squats') {
      addKeyword(pose.id, 'squats');
      addKeyword(pose.id, 'bodyweight squats');
    } else if (pose.id === 'pushups') {
      addKeyword(pose.id, 'pushups');
      addKeyword(pose.id, 'push ups');
      addKeyword(pose.id, 'push-ups');
    } else if (pose.id === 'lunges') {
      addKeyword(pose.id, 'lunges');
      addKeyword(pose.id, 'alternating lunges');
    } else if (pose.id === 'jumping_jacks') {
      addKeyword(pose.id, 'jumping jacks');
    } else if (pose.id === 'box_breathing') {
      addKeyword(pose.id, 'box breathing');
      addKeyword(pose.id, 'sama vritti');
    } else if (pose.id === 'breathing_4_7_8') {
      addKeyword(pose.id, '4 7 8 breathing');
      addKeyword(pose.id, 'relaxing breath');
    } else if (pose.id === 'anulom_vilom') {
      addKeyword(pose.id, 'anulom vilom');
      addKeyword(pose.id, 'alternate nostril breathing');
    } else if (pose.id === 'recovery_breath') {
      addKeyword(pose.id, 'recovery breath');
    }
  }

  // Sort globally by keyword length descending to prevent substring collisions
  // (e.g. "warrior iii" before "warrior ii" before "warrior i")
  return entries.sort((a, b) => b.keyword.length - a.keyword.length);
}

export function useSpeechRecognition(
  handlers: VoiceCommandHandlers,
  enabled = true,
  poses: YogaPose[] = []
) {
  const [isListening, setIsListening] = useState(false);
  const isListeningRef = useRef(false);
  const handlersRef = useRef(handlers);
  handlersRef.current = handlers;

  const sortedKeywords = useMemo(() => buildSortedAsanaKeywords(poses), [poses]);
  const sortedKeywordsRef = useRef(sortedKeywords);
  sortedKeywordsRef.current = sortedKeywords;

  const [lastCommand, setLastCommand] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef<any>(null);
  const restartTimerRef = useRef<any>(null);

  const processTranscript = useCallback((transcript: string) => {
    const clean = transcript.toLowerCase().trim();
    setLastCommand(clean);
    console.log(`🎤 Voice command heard: "${clean}"`);
    const currentHandlers = handlersRef.current;

    // 1. Explicit ENABLE Auto Asana Scanner
    if (
      clean.includes('enable auto asana') ||
      clean.includes('enable asana scanner') ||
      clean.includes('turn on asana scanner') ||
      clean.includes('start asana scanner') ||
      clean.includes('activate asana scanner') ||
      clean.includes('enable auto pose') ||
      clean.includes('enable auto-pose') ||
      clean.includes('enable auto scanner') ||
      clean.includes('enable pose scanner') ||
      clean.includes('enable scanner') ||
      clean.includes('turn on auto pose') ||
      clean.includes('turn on auto-pose') ||
      clean.includes('turn on auto scanner') ||
      clean.includes('turn on pose scanner') ||
      clean.includes('turn on scanner') ||
      clean.includes('turn on the scanner') ||
      clean.includes('start auto pose') ||
      clean.includes('start auto scanner') ||
      clean.includes('start pose scanner') ||
      clean.includes('start scanner') ||
      clean.includes('activate auto pose') ||
      clean.includes('activate scanner') ||
      clean === 'enable auto' ||
      clean === 'turn on auto'
    ) {
      if (currentHandlers.onEnableAutoDetect) {
        currentHandlers.onEnableAutoDetect();
      } else {
        currentHandlers.onToggleAutoDetect?.();
      }
      return;
    }

    // 2. Explicit DISABLE Auto Asana Scanner
    if (
      clean.includes('disable auto asana') ||
      clean.includes('disable asana scanner') ||
      clean.includes('turn off asana scanner') ||
      clean.includes('stop asana scanner') ||
      clean.includes('deactivate asana scanner') ||
      clean.includes('disable auto pose') ||
      clean.includes('disable auto-pose') ||
      clean.includes('disable auto scanner') ||
      clean.includes('disable pose scanner') ||
      clean.includes('disable scanner') ||
      clean.includes('turn off auto pose') ||
      clean.includes('turn off auto-pose') ||
      clean.includes('turn off auto scanner') ||
      clean.includes('turn off pose scanner') ||
      clean.includes('turn off scanner') ||
      clean.includes('turn off the scanner') ||
      clean.includes('stop auto pose') ||
      clean.includes('stop auto scanner') ||
      clean.includes('stop pose scanner') ||
      clean.includes('stop scanner') ||
      clean.includes('deactivate auto pose') ||
      clean.includes('deactivate scanner') ||
      clean === 'disable auto' ||
      clean === 'turn off auto'
    ) {
      if (currentHandlers.onDisableAutoDetect) {
        currentHandlers.onDisableAutoDetect();
      } else {
        currentHandlers.onToggleAutoDetect?.();
      }
      return;
    }

    // 3. Toggle Auto Pose Scanner or Query Detected Pose
    if (
      clean.includes('toggle auto') ||
      clean.includes('auto asana scanner') ||
      clean.includes('auto pose scanner') ||
      clean.includes('auto detect') ||
      clean.includes('auto scanner') ||
      clean.includes('auto asana') ||
      clean.includes('auto pose') ||
      clean.includes('scan asana') ||
      clean.includes('scan pose') ||
      clean.includes('identify asana') ||
      clean.includes('identify pose')
    ) {
      currentHandlers.onToggleAutoDetect?.();
      return;
    }

    if (
      clean.includes('what pose am i doing') ||
      clean.includes('what pose is this') ||
      clean.includes('what asana am i doing') ||
      clean.includes('what asana is this') ||
      clean.includes('which asana is this') ||
      clean.includes('which pose is this')
    ) {
      currentHandlers.onQueryCurrentPose?.();
      return;
    }

    // 4. RESET Timer
    if (
      clean.includes('reset timer') ||
      clean.includes('restart timer') ||
      clean.includes('clear timer') ||
      clean.includes('reset the timer') ||
      clean.includes('restart the timer') ||
      clean.includes('reset hold') ||
      clean.includes('restart hold') ||
      clean.includes('reset clock') ||
      clean === 'reset'
    ) {
      currentHandlers.onResetTimer?.();
      return;
    }

    // 5. SET Timer
    const minuteMatch = clean.match(/(?:set\s+(?:the\s+)?timer\s+(?:to|for)?|timer\s+(?:to|for)?|change\s+timer\s+(?:to|for)?)\s*(\d+)\s*(?:minute|minutes|min|mins|m)\b/);
    if (minuteMatch && minuteMatch[1]) {
      const mins = parseInt(minuteMatch[1], 10);
      if (mins > 0 && mins <= 10) {
        currentHandlers.onSetTimer?.(mins * 60);
        return;
      }
    }

    const secMatch = clean.match(/(?:set\s+(?:the\s+)?timer\s+(?:to|for)?|timer\s+(?:to|for)?|change\s+timer\s+(?:to|for)?)\s*(\d+)\s*(?:seconds|second|secs|sec|s)?\b/);
    if (secMatch && secMatch[1]) {
      const secs = parseInt(secMatch[1], 10);
      if (secs >= 5 && secs <= 600) {
        currentHandlers.onSetTimer?.(secs);
        return;
      }
    }

    // 6. PAUSE Timer
    if (
      clean.includes('pause timer') ||
      clean.includes('pause hold') ||
      clean === 'pause' ||
      clean.includes('hold on') ||
      clean.includes('wait a second')
    ) {
      currentHandlers.onPauseTimer?.();
      return;
    }

    // 7. RESUME Timer
    if (
      clean.includes('resume timer') ||
      clean.includes('resume hold') ||
      clean.includes('start timer') ||
      clean.includes('continue timer') ||
      clean === 'resume' ||
      clean === 'continue'
    ) {
      currentHandlers.onResumeTimer?.();
      return;
    }

    // 8. Next / Previous Asana Navigation
    if (
      clean.includes('next asana') ||
      clean.includes('next pose') ||
      clean.includes('go to next') ||
      clean === 'next'
    ) {
      currentHandlers.onNextPose?.();
      return;
    }

    if (
      clean.includes('previous asana') ||
      clean.includes('prev asana') ||
      clean.includes('previous pose') ||
      clean.includes('prev pose') ||
      clean.includes('go to previous') ||
      clean === 'previous'
    ) {
      currentHandlers.onPrevPose?.();
      return;
    }

    // 9. Change / Switch / Start Asana across all asanas (globally sorted longest-first with word boundaries)
    for (const entry of sortedKeywordsRef.current) {
      if (entry.regex.test(clean)) {
        currentHandlers.onStartPose?.(entry.id);
        return;
      }
    }

    // Generic warrior fallback
    if (clean.includes('warrior')) {
      currentHandlers.onStartPose?.('virabhadrasana_i');
      return;
    }

    // 10. Posture, Form & Asana Alignment Query
    if (
      clean.includes('how is my asana') ||
      clean.includes('check my asana') ||
      clean.includes('how is my alignment') ||
      clean.includes('check my alignment') ||
      clean.includes('check alignment') ||
      clean.includes('correct my asana') ||
      clean.includes('fix my asana') ||
      clean.includes('how is my form') ||
      clean.includes('check my form') ||
      clean.includes('how is my posture') ||
      clean.includes('check posture') ||
      clean.includes('correct my pose') ||
      clean.includes('fix my pose') ||
      clean.includes('correction') ||
      clean.includes('how to correct') ||
      clean.includes('how do i correct') ||
      clean.includes('how to fix') ||
      clean.includes('what should i do') ||
      clean.includes('what to do') ||
      clean.includes('am i doing it right') ||
      clean.includes('correct me') ||
      clean.includes('posture') ||
      clean.includes('alignment')
    ) {
      currentHandlers.onQueryPosture?.();
      return;
    }

    // 11. Stop / End Session
    if (
      clean.includes('stop session') ||
      clean.includes('end session') ||
      clean.includes('finish session') ||
      clean.includes('complete session') ||
      clean.includes('quit session')
    ) {
      currentHandlers.onStopSession?.();
      return;
    }
  }, []);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    let isCancelled = false;
    setIsSupported(true);
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      if (isCancelled) return;
      setIsListening(true);
      isListeningRef.current = true;
    };

    recognition.onresult = (event: any) => {
      if (isCancelled) return;
      const current = event.resultIndex;
      const transcript = event.results[current][0].transcript;
      processTranscript(transcript);
    };

    recognition.onerror = (event: any) => {
      console.warn('Speech recognition status/error:', event.error);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setIsListening(false);
        isListeningRef.current = false;
      }
    };

    recognition.onend = () => {
      // Auto restart smoothly only if still mounted and enabled
      if (!isCancelled && enabled && isListeningRef.current) {
        if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
        restartTimerRef.current = setTimeout(() => {
          if (isCancelled || !isListeningRef.current) return;
          try {
            recognition.start();
          } catch (e) {
            // ignore
          }
        }, 150);
      } else {
        if (!isCancelled) {
          setIsListening(false);
        }
        isListeningRef.current = false;
      }
    };

    recognitionRef.current = recognition;

    if (enabled) {
      try {
        recognition.start();
        setIsListening(true);
        isListeningRef.current = true;
      } catch (e) {
        console.warn('Could not auto-start speech recognition:', e);
      }
    }

    return () => {
      isCancelled = true;
      isListeningRef.current = false;
      if (restartTimerRef.current) {
        clearTimeout(restartTimerRef.current);
        restartTimerRef.current = null;
      }
      recognition.onend = null;
      recognition.onresult = null;
      recognition.onstart = null;
      recognition.onerror = null;
      try {
        recognition.stop();
      } catch (e) {
        // ignore
      }
    };
  }, [enabled, processTranscript]);

  const toggleListening = useCallback(() => {
    if (!recognitionRef.current) return;
    if (isListeningRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      isListeningRef.current = false;
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
        isListeningRef.current = true;
      } catch (e) {
        console.error('Failed to start speech recognition:', e);
      }
    }
  }, []);

  return {
    isListening,
    isSupported,
    lastCommand,
    toggleListening
  };
}
