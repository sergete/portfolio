import { useCallback, useEffect, useRef } from "react";

const KONAMI_SEQUENCE = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];

export function useKonamiCode(onUnlock: () => void) {
  const indexRef = useRef(0);
  const callbackRef = useRef(onUnlock);

  useEffect(() => {
    callbackRef.current = onUnlock;
  }, [onUnlock]);

  const pushInput = useCallback((key: string) => {
    const normalized = key.toLowerCase();
    if (normalized === KONAMI_SEQUENCE[indexRef.current]) {
      indexRef.current += 1;
      if (indexRef.current === KONAMI_SEQUENCE.length) {
        indexRef.current = 0;
        callbackRef.current();
      }
    } else {
      indexRef.current = normalized === KONAMI_SEQUENCE[0] ? 1 : 0;
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      pushInput(e.key);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pushInput]);

  return { pushInput };
}
