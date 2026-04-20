import { useState, useCallback, useRef, useEffect } from 'react';
import { type ExecutionStep } from '../data/types';

interface PlaybackState {
  currentIndex: number;
  isPlaying: boolean;
  speed: number;
}

export function usePlayback(steps: ExecutionStep[]) {
  const [state, setState] = useState<PlaybackState>({
    currentIndex: -1,
    isPlaying: false,
    speed: 1,
  });
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const currentStep = state.currentIndex >= 0 ? steps[state.currentIndex] : null;
  const isAtEnd = state.currentIndex >= steps.length - 1;
  const progress = steps.length > 0 ? (state.currentIndex + 1) / steps.length : 0;

  const stepForward = useCallback(() => {
    setState(prev => {
      if (prev.currentIndex >= steps.length - 1) {
        return { ...prev, isPlaying: false };
      }
      return { ...prev, currentIndex: prev.currentIndex + 1 };
    });
  }, [steps.length]);

  const stepBack = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentIndex: Math.max(-1, prev.currentIndex - 1),
      isPlaying: false,
    }));
  }, []);

  const play = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: true }));
  }, []);

  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: false }));
  }, []);

  const reset = useCallback(() => {
    setState(prev => ({ ...prev, currentIndex: -1, isPlaying: false }));
  }, []);

  const jumpTo = useCallback((index: number) => {
    setState(prev => ({
      ...prev,
      currentIndex: Math.min(Math.max(-1, index), steps.length - 1),
      isPlaying: false,
    }));
  }, [steps.length]);

  const setSpeed = useCallback((speed: number) => {
    setState(prev => ({ ...prev, speed }));
  }, []);

  const skipToEnd = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentIndex: steps.length - 1,
      isPlaying: false,
    }));
  }, [steps.length]);

  useEffect(() => {
    if (state.isPlaying && !isAtEnd) {
      const delay = Math.max(100, 600 / state.speed);
      timerRef.current = setTimeout(stepForward, delay);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [state.isPlaying, state.currentIndex, state.speed, isAtEnd, stepForward]);

  useEffect(() => {
    if (isAtEnd && state.isPlaying) {
      setState(prev => ({ ...prev, isPlaying: false }));
    }
  }, [isAtEnd, state.isPlaying]);

  return {
    currentStep,
    currentIndex: state.currentIndex,
    isPlaying: state.isPlaying,
    speed: state.speed,
    isAtEnd,
    progress,
    totalSteps: steps.length,
    stepForward,
    stepBack,
    play,
    pause,
    reset,
    jumpTo,
    setSpeed,
    skipToEnd,
  };
}
