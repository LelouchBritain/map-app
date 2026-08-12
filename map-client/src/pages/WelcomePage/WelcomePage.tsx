import { Button } from "@mui/material";
import { useFileStore } from "../../store/fileStore";
import { useModeStore } from "../../store/modeStore";
import { useEffect } from "react";

import "./WelcomePage.css";

export default function WelcomePage() {
  const { newFile, openFile } = useFileStore((state) => state);
  const setMode = useModeStore((state) => state.setMode);

  const handleNewFileClick = () => {
    newFile();
    setMode("edit");
  };
  const handleOpenClick = async () => {
    await openFile();
  };

  useEffect(() => {
    window.electron.setMenuVisible(false);

    return () => {
      window.electron.setMenuVisible(true);
    };
  });

  return (
    <>
      <div className="welcome">
        
        <div className="welcome-container">
          <h1>Добро пожаловать в Saqşy!</h1>
          <p>Откройте файл или создайте новый.</p>

          <div className="welcome-btns">
            <Button
              onClick={handleNewFileClick}
              variant="outlined"
              color="success"
            >
              Создать файл
            </Button>
            <Button
              onClick={handleOpenClick}
              variant="outlined"
              color="warning"
            >
              Открыть файл
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
