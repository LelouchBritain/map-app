const { Menu } = require("electron");

const template = [
  {
    label: "Файл",
    submenu: [
      {
        label: "Создать",
        click: (_, browserWindow) => {
          if (!browserWindow) return;
          browserWindow.webContents.send("menu:action", "new");
        },
      },
      {
        label: "Открыть",
        click: (_, browserWindow) => {
          if (!browserWindow) return;
          browserWindow.webContents.send("menu:action", "open");
        },
      },
      { type: "separator" },
      {
        label: "Сохранить",
        click: (_, browserWindow) => {
          if (!browserWindow) return;
          browserWindow.webContents.send("menu:action", "save");
        },
      },
      {
        label: "Сохранить как",
        click: (_, browserWindow) => {
          if (!browserWindow) return;
          browserWindow.webContents.send("menu:action", "saveAs");
        },
      },
      { type: "separator" },
      { role: "quit", label: "Выйти" },
    ],
  },
  {
    label: "Редактировать",
    submenu: [
      { role: "undo", label: "Отмена" },
      { role: "redo", label: "Возврат" },
    ],
  },
  {
    label: "Вид",
    submenu: [
      { role: "reload", label: "Перезагрузить" },
      { role: "forceReload", label: "Перезагрузить принудительно" },
      { role: "toggleDevTools", label: "Инструменты разработчика" },
      { type: "separator" },
      { role: "resetZoom", label: "Сбросить масштаб" },
      { role: "zoomIn", label: "Увеличить" },
      { role: "zoomOut", label: "Уменьшить" },
      { type: "separator" },
      { role: "togglefullscreen", label: "Полноэкранный режим" },
    ],
  },
  {
    label: "Окно",
    submenu: [
      { role: "minimize", label: "Свернуть" },
      { role: "zoom", label: "Раскрыть" },
      { role: "close", label: "Закрыть" },
    ],
  },
];

const menu = Menu.buildFromTemplate(template);
Menu.setApplicationMenu(menu);
