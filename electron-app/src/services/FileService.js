const { ipcMain, dialog } = require("electron");
const fs = require("fs/promises");

class FileService {
  register() {
    ipcMain.handle("file:open", this.open.bind(this));
    ipcMain.handle("file:save", this.save.bind(this));
    ipcMain.handle("file:saveAs", this.saveAs.bind(this));
  }
  async open() {
    try {
      const result = await dialog.showOpenDialog({ properties: ["openFile"] });

      if (result.canceled) return null;

      const filePath = result.filePaths[0];
      const content = await fs.readFile(filePath, "utf-8");

      return { path: filePath, content };
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  async save(event, { path, content }) {
    try {
      if (!path) {
        return this.saveAs(event, content);
      }
      await fs.writeFile(path, JSON.stringify(content, null, 2), "utf-8");
      return { path };
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  async saveAs(_, content) {
    const stringedContent = JSON.stringify(content, null, 2);
    try {
      const result = await dialog.showSaveDialog({
        filters: [{ name: "JSON", extensions: ["json"] }],
      });

      if (result.canceled) return null;

      await fs.writeFile(result.filePath, stringedContent, "utf-8");

      return { path: result.filePath };
    } catch (error) {
      console.error(error);
      return null;
    }
  }
}

module.exports = FileService;
