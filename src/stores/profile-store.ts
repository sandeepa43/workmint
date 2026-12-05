import { demoProfile, emptyProfile, type Profile } from "@/lib/profile";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { browserStorage } from "@/stores/storage";

type ProfileState = {
  profile: Profile;
  customized: boolean;
  setProfile: (profile: Profile) => void;
  loadDemo: () => void;
  startBlank: () => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: demoProfile,
      customized: false,
      setProfile: (profile) => set({ profile, customized: true }),
      loadDemo: () => set({ profile: demoProfile, customized: false }),
      startBlank: () => set({ profile: emptyProfile(), customized: true }),
    }),
    { name: "workmint-profile", storage: browserStorage, skipHydration: true, version: 1 },
  ),
);
