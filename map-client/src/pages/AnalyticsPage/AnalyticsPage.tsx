import { useEffect, useMemo, useState } from "react";
import AgTable from "../../components/AgTable/AgTable";
import Charts from "../../components/Charts/Charts";
import { useFileStore } from "../../store/fileStore";
import { getTableData } from "../../utils/utils";
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import DataForm from "../../components/DataForm/DataForm";
import { useModeStore } from "../../store/modeStore";
import OverallView from "../../components/OverallView/OverallView";
import type { ITableData } from "../../interfaces/IData";

import "./AnalyticsPage.css";

type TDataDisplay = "table" | "charts" | "overall";

export default function AnalyticsPage() {
  const data = useFileStore((state) => state.content);
  const [open, setOpen] = useState(false);
  const mode = useModeStore((state) => state.mode);

  const [dataDisplay, setDataDisplay] = useState<TDataDisplay>("table");

  const tableData: ITableData[] = useMemo(() => getTableData(data), [data]);

  const unitsWithoutStats = useMemo(() => {
    const statUnitsIds = new Set(data.stats.map((s) => s.unitId));

    return data.units.filter((u) => !statUnitsIds.has(u.id));
  }, [data]);

  const handleClose = () => {
    setOpen(false);
  };

  const handleDisplayModeChange = (
    _: React.MouseEvent<HTMLElement>,
    value: TDataDisplay | null,
  ) => {
    if (value) {
      setDataDisplay(value);
    }
  };

  useEffect(() => {
    console.log("unitsWithoutStats", unitsWithoutStats);
  }, [unitsWithoutStats]);

  return (
    <>
      {data.units.length <= 0 ? (
        <>
          <div className="analytics-warning">
            <div className="analytics-warning-container">
              <Typography color="warning">
                • Пожалуйста, добавьте не менее 1 учреждения, чтобы работать со
                статистическими данными!
              </Typography>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="analytics">
            {unitsWithoutStats.length > 0 && dataDisplay !== "overall" && (
              <div className="statless-units">
                <Typography
                  color="warning"
                  sx={{ textAlign: "left", padding: "10px" }}
                >
                  • Имеются учреждения без статистичесих данных. Пожалуйста,
                  внесите статистические данные для них, или удалите!
                </Typography>
                <div className="statless-units-list">
                  {unitsWithoutStats.map((unit) => (
                    <div key={unit.id} className="statless-units-card">
                      <Typography className="statless-units-text" key={unit.id}>
                        Учреждение {unit.name}
                      </Typography>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <ToggleButtonGroup
              exclusive
              fullWidth
              color="success"
              value={dataDisplay}
              onChange={handleDisplayModeChange}
              sx={{
                bgcolor: "grey.100",
                p: 0.5,
                borderRadius: 3,

                "& .MuiToggleButton-root": {
                  border: 0,
                  borderRadius: 2,
                  fontWeight: 600,
                  color: "text.secondary",
                },

                "& .MuiToggleButton-root.Mui-selected": {
                  bgcolor: "#51b83a",
                  color: "common.white",
                  boxShadow: 2,
                },

                "& .MuiToggleButton-root.Mui-selected:hover": {
                  bgcolor: "#197e1f",
                },
              }}
            >
              <ToggleButton value="table">Таблица</ToggleButton>
              <ToggleButton value="charts">Графики</ToggleButton>
              <ToggleButton value="overall">Общая сводка</ToggleButton>
            </ToggleButtonGroup>

            {mode === "edit" && dataDisplay !== "overall" && (
              <Button
                sx={{ margin: "10px 0" }}
                variant="contained"
                onClick={() => setOpen(true)}
              >
                + Добавить данные
              </Button>
            )}
            {dataDisplay === "table" && (
              <>
                <AgTable tableData={tableData} />
              </>
            )}

            {dataDisplay === "charts" && <Charts tableData={tableData} />}

            {dataDisplay === "overall" && <OverallView tableData={tableData} />}
          </div>
        </>
      )}

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>Создание годовых данных</DialogTitle>
        <DialogContent>
          <DataForm setOpen={setOpen} />
        </DialogContent>
      </Dialog>
    </>
  );
}
