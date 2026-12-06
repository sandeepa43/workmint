import { createJSONStorage } from "zustand/middleware";

const memory = new Map<string, string>();

const safeLocalStorage = {
  getItem: (name: string) => {
    if (typeof window === "undefined") return memory.get(name) ?? null;
    const current = window.localStorage.getItem(name);
    if (current != null || !name.startsWith("kitlume-")) return current;
    const previous = window.localStorage.getItem(name.replace("kitlume-", "workmint-"));
    if (previous == null) return null;
    window.localStorage.setItem(name, previous);
    return previous;
  },
  setItem: (name: string, value: string) => {
    if (typeof window === "undefined") {
      memory.set(name, value);
      return;
    }
    window.localStorage.setItem(name, value);
  },
  removeItem: (name: string) => {
    if (typeof window === "undefined") {
      memory.delete(name);
      return;
    }
    window.localStorage.removeItem(name);
  },
};

export const browserStorage = createJSONStorage(() => safeLocalStorage);
