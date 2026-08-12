import { create } from "zustand";

type Severity = "success" | "error" | "warning" | "info";

interface NotificationStore {
  open: boolean;
  message: string;
  severity: Severity;

  show: (message: string, severity?: Severity) => void;
  close: () => void;
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  open: false,
  message: "",
  severity: "info",

  show: (message, severity = "info") =>
    set({
      open: true,
      message,
      severity,
    }),

  close: () =>
    set({
      open: false,
    }),
}));