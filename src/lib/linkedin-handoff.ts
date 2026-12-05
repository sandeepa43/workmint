import type { Profile } from "@/lib/profile";

type Handoff = {
  profile: Profile;
  note: string;
  expires: number;
};

const globalStore = globalThis as typeof globalThis & { __workmintLinkedIn?: Map<string, Handoff> };

const handoffs = globalStore.__workmintLinkedIn ?? new Map<string, Handoff>();
globalStore.__workmintLinkedIn = handoffs;

export const saveLinkedInHandoff = (id: string, profile: Profile, note: string) => {
  handoffs.set(id, { profile, note, expires: Date.now() + 10 * 60 * 1000 });
};

export const takeLinkedInHandoff = (id: string) => {
  const entry = handoffs.get(id);
  if (!entry || entry.expires < Date.now()) {
    handoffs.delete(id);
    return null;
  }
  return entry;
};
