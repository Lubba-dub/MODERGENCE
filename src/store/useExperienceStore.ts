import { create } from "zustand";

type ExperienceState = {
  activeSection: string;
  setActiveSection: (section: string) => void;
};

export const useExperienceStore = create<ExperienceState>((set) => ({
  activeSection: "hero",
  setActiveSection: (section) => set({ activeSection: section }),
}));
