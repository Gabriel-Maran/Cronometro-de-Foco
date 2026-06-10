import { useState, useEffect, useRef, useCallback } from 'react';
import { Vibration } from 'react-native';

export const TIMER_STATUS = {
  IDLE: 'idle',
  RUNNING: 'running',
  PAUSED: 'paused',
  DONE: 'done',
};

export function useTimer({ durationMinutes, onComplete }) {
  const totalSeconds = durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [status, setStatus] = useState(TIMER_STATUS.IDLE);
  const intervalRef = useRef(null);

  const clear = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    setSecondsLeft(totalSeconds);
    setStatus(TIMER_STATUS.IDLE);
    clear();
  }, [durationMinutes]);

  useEffect(() => {
    if (status !== TIMER_STATUS.RUNNING) return;

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setStatus(TIMER_STATUS.DONE);
          Vibration.vibrate([0, 400, 200, 400, 200, 600]);
          onComplete?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return clear;
  }, [status]);

  const start = useCallback(() => setStatus(TIMER_STATUS.RUNNING), []);
  const pause = useCallback(() => {
    clear();
    setStatus(TIMER_STATUS.PAUSED);
  }, []);
  const resume = useCallback(() => setStatus(TIMER_STATUS.RUNNING), []);
  const cancel = useCallback(() => {
    clear();
    setSecondsLeft(totalSeconds);
    setStatus(TIMER_STATUS.IDLE);
  }, [totalSeconds]);
  const reset = useCallback(() => {
    clear();
    setSecondsLeft(totalSeconds);
    setStatus(TIMER_STATUS.IDLE);
  }, [totalSeconds]);

  const progress = 1 - secondsLeft / totalSeconds;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return { secondsLeft, progress, display, status, start, pause, resume, cancel, reset };
}
