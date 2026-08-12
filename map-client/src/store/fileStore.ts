import { create } from "zustand";
import { objEmptyData } from "../interfaces/IData";
import { DataSchema, type IData } from "../utils/zodValidator";
import { useNotificationStore } from "./notificationStore";

interface FileStore {
  path: string;
  setPath: (path: string) => void;
  content: IData;
  setContent: (data: IData) => void;
  updateContent: (content: IData) => void;
  isDirty: boolean | null;
  setIsDirty: (isDirty: boolean) => void;

  openFile: () => Promise<void>;
  newFile: () => void;
  save: () => Promise<void>;
  saveAs: () => Promise<void>;
}

export const useFileStore = create<FileStore>((set, get) => ({
  path: "",
  setPath: (path) => set({ path }),
  content: objEmptyData,
  setContent: (content) => set({ content }),
  updateContent: (content: IData) => {
    set({ content, isDirty: true });
  },
  isDirty: null,
  setIsDirty: (isDirty) => set({ isDirty }),
  openFile: async () => {
    try {
      const response = await window.electron.openFile();
      if (!response) return;

      let parsed: unknown;

      try {
        parsed = JSON.parse(response.content);
      } catch {
        throw new Error("Файл не является корректным JSON.");
      }

      const result = DataSchema.safeParse(parsed);

      if (!result.success) {
        throw new Error("Структура файла не соответствует ожидаемому формату.");
      }

      set({
        content: result.data,
        path: response.path,
        isDirty: false,
      });

      useNotificationStore.getState().show("Файл успешно открыт", "success");
      if (!result.success) {
        throw new Error("Структура файла не соответствует ожидаемому формату.");
      }
    } catch (error) {
      console.error(error);

      useNotificationStore
        .getState()
        .show(
          error instanceof Error
            ? error.message
            : "Произошла неизвестная ошибка",
          "error",
        );
    }
  },

  newFile: () => {
    set({ path: "", content: objEmptyData, isDirty: false });
    useNotificationStore.getState().show("Создан новый файл", "info");
  },

  save: async () => {
    const { path, content } = get();

    console.log("Содержимое перед сохранением:", content);
    try {
      const response = await window.electron.saveFile({
        path,
        content,
      });
      if (!response) return;
      set({
        path: response.path,
        isDirty: false,
      });
      useNotificationStore.getState().show("Файл успешно сохранен", "success");
    } catch (error) {
      console.error(error);

      useNotificationStore
        .getState()
        .show(
          error instanceof Error
            ? error.message
            : "Произошла неизвестная ошибка",
          "error",
        );
    }
  },

  saveAs: async () => {
    const { content } = get();
    try {
      const response = await window.electron.saveFileAs(content);
      if (!response) return;
      set({
        path: response.path,
        isDirty: false,
      });
      useNotificationStore.getState().show("Файл успешно сохранен", "success");
    } catch (error) {
      console.error(error);

      useNotificationStore
        .getState()
        .show(
          error instanceof Error
            ? error.message
            : "Произошла неизвестная ошибка",
          "error",
        );
    }
  },
}));
