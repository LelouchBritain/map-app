import { create } from "zustand";
import type { TMode } from "../interfaces/TModes";

interface ModeStore {
  mode: TMode;
  setMode: (mode: TMode) => void;
}

export const useModeStore = create<ModeStore>((set) => ({
  mode: "watch",
  setMode: (mode) => set({ mode }),
}));
