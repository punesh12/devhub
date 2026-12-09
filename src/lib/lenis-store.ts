import type Lenis from "lenis";

type Listener = () => void;

let instance: Lenis | null = null;
const listeners = new Set<Listener>();

const emit = () => {
  listeners.forEach((listener) => listener());
};

export const setLenisInstance = (next: Lenis | null) => {
  instance = next;
  emit();
};

export const subscribeLenis = (listener: Listener): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const getLenisSnapshot = (): Lenis | null => instance;

export const getLenisServerSnapshot = (): null => null;
