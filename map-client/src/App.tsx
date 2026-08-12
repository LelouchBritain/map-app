import { Routes, Route } from "react-router-dom";
import MainPage from "./pages/MainPage/MainPage";
import AnalyticsPage from "./pages/AnalyticsPage/AnalyticsPage";
import Layout from "./Layout";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title,
  PointElement,
  LineElement,
  ScatterController,
} from "chart.js";
import { useFileStore } from "./store/fileStore";
import { useEffect, useState } from "react";
import { Button, Dialog, DialogContent, DialogTitle } from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useNotificationStore } from "./store/notificationStore";

export type MenuAction = "new" | "open" | "save" | "saveAs";

import "./App.css";
import { useModeStore } from "./store/modeStore";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Title,
  ScatterController,
);

export default function App() {
  const { isDirty, newFile, save, saveAs, openFile } = useFileStore(
    (state) => state,
  );
  const handlers = {
    save,
    saveAs,

    new: () => {
      if (isDirty) {
        setPendingAction("new");
        setConfirmOpen(true);
        return;
      }

      newFile();
    },

    open: () => {
      if (isDirty) {
        setPendingAction("open");
        setConfirmOpen(true);
        return;
      }

      openFile();
    },
  };

  const { open, message, severity, close } = useNotificationStore();
  const setMode = useModeStore((state) => state.setMode);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<MenuAction | null>(null);

  const handleClose = () => {
    setConfirmOpen(false);
  };

  const handleConfirm = () => {
    switch (pendingAction) {
      case "new":
        newFile();
        break;

      case "open":
        openFile();
        break;
    }

    setPendingAction(null);
    setConfirmOpen(false);
  };

  useEffect(() => {
    return window.electron.onMenuAction((action) => {
      handlers[action]?.();
    });
  }, []);

  useEffect(() => {
    if (isDirty === null) {
      newFile();
      setMode("edit");
    }
  }, [isDirty, newFile, setMode]);

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<MainPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
        </Route>
      </Routes>

      <Dialog open={confirmOpen} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>Подтвердите действие</DialogTitle>
        <DialogContent>
          У вас остались несохраненные изменения. Вы уверены что хотите их
          сбросить?
          <div
            className="confirm-btns"
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              className="confirm-btns-container"
              style={{ padding: "10px", display: "flex", gap: "20px" }}
            >
              <Button
                onClick={handleConfirm}
                variant="outlined"
                color="warning"
              >
                Да
              </Button>
              <Button onClick={handleClose} variant="outlined" color="success">
                Нет
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={close}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      >
        <Alert
          severity={severity}
          onClose={close}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      </Snackbar>
    </>
  );
}
