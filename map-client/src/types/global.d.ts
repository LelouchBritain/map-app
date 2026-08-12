export {};
type MenuAction = "new" | "open" | "save" | "saveAs";

declare global {
  interface Window {
    electron: {
      chrome: () => string;
      node: () => string;
      electron: () => string;
      ping: () => Promise<any>;
      openFile: () => Promise<{ path: string; content: string } | null>;
      saveFile: (data: {
        path: string | null;
        content: IData;
      }) => Promise<{ path: string } | null>;
      saveFileAs: (content: IData) => Promise<{ path: string } | null>;
      setMenuVisible: (setVisible: boolean) => Promise<void>;
      onMenuAction: (callback: (action: MenuAction) => void) => () => void;
    };
  }
}
