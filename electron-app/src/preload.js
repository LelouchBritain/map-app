const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electron", {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron,
  ping: () => ipcRenderer.invoke("ping"),
  openFile: () => ipcRenderer.invoke("file:open"),
  saveFile: ({ path, content }) =>
    ipcRenderer.invoke("file:save", { path, content }),
  saveFileAs: (content) => ipcRenderer.invoke("file:saveAs", content),
  setMenuVisible: (visible) => ipcRenderer.send("menu:setVisible", visible),

  onMenuAction(callback) {
    const listener = (_, action) => callback(action);

    ipcRenderer.on("menu:action", listener);

    return () => ipcRenderer.off("menu:action", listener);
  },
});
