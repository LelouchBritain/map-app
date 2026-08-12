import { AgGridProvider, AgGridReact } from "ag-grid-react";
import {
  AllCommunityModule,
  type ColDef,
  type ICellRendererParams,
  themeQuartz,
} from "ag-grid-community";
import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { useModeStore } from "../../store/modeStore";
import DataForm from "../DataForm/DataForm";
import StatsView from "../StatsView/StatsView";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import { useFileStore } from "../../store/fileStore";
import type { ITableData } from "../../interfaces/IData";

import "./AgTable.css";

interface Props {
  tableData: ITableData[];
}

export default function AgTable({ tableData }: Props) {
  // Mode - Edit / Watch
  const mode = useModeStore((state) => state.mode);
  const { content, updateContent } = useFileStore((state) => state);

  // Table
  const modules = [AllCommunityModule];
  // Modal
  const [selectedData, setSelectedData] = useState<ITableData | null>(null);
  const [open, setOpen] = useState(false);
  const [deleteData, setDeleteData] = useState<ITableData | null>(null);

  const handleOpen = (data: ITableData) => {
    setSelectedData(data);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedData(null);
  };

  const handleDelete = (dataId: number) => {
    updateContent({
      ...content,
      stats: content.stats.filter((stat) => stat.id !== dataId),
    });

    if (selectedData?.id === dataId) {
      handleClose();
    }

    setDeleteData(null);
  };

  const colDefs: ColDef<ITableData>[] = [
    ...(mode === "edit"
      ? [
          {
            headerName: "Действия",
            width: 100,
            sortable: false,
            filter: false,
            cellRenderer: (params: any) => (
              <IconButton
                color="error"
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  setDeleteData(params.data);
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            ),
          },
        ]
      : []),
    { field: "year", headerName: "Год", width: 100 },
    {
      field: "name",
      headerName: "Учреждение",
      cellRenderer: (params: ICellRendererParams<ITableData, string>) => (
        <Button
          variant="text"
          onClick={() => {
            if (params.data) {
              handleOpen(params.data);
            }
          }}
        >
          {params.value}
        </Button>
      ),
    },
    { field: "commander", headerName: "Командир (Начальник)" },
    {
      field: "totalPersonnel",
      headerName: "Кол-во лич. состава",
      width: 120,
    },
    { field: "traumNum", headerName: "Кол-во травм", width: 100 },
    { field: "deathsNum", headerName: "Кол-во смертей", width: 100 },
    { field: "adminOffNum", headerName: "Кол-во адм. прав.", width: 100 },
    { field: "crimOffNum", headerName: "Кол-во уг. прав.", width: 100 },
    { field: "securityCamNum", headerName: "Кол-во камер", width: 120 },
    {
      field: "requiredCamNum",
      headerName: "Кол-во необходимых камер",
      width: 125,
    },
    { field: "psycholigistsNum", headerName: "Кол-во психологов", width: 100 },
  ];

  useEffect(() => {}, [tableData]);

  return (
    <>
      <div className="agtable-container">
        <AgGridProvider modules={modules}>
          <div
            style={{
              height: 580,
              width: "100%",
              margin: "0 auto",
            }}
          >
            <AgGridReact
              theme={themeQuartz}
              rowData={tableData}
              columnDefs={colDefs}
              defaultColDef={{
                wrapHeaderText: true,
                autoHeaderHeight: true,
                filter: true,
              }}
            />
          </div>
        </AgGridProvider>
      </div>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {mode === "edit"
            ? "Редактирование статистики"
            : "Просмотр статистики"}
        </DialogTitle>
        <DialogContent>
          {mode === "edit" ? (
            <DataForm setOpen={setOpen} dataId={selectedData?.id} />
          ) : (
            <StatsView data={selectedData} />
          )}
        </DialogContent>

        <DialogActions>
          <Button color="error" onClick={handleClose}>
            Закрыть
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={!!deleteData} onClose={() => setDeleteData(null)}>
        <DialogTitle>Удаление статистики</DialogTitle>

        <DialogContent>
          Вы действительно хотите удалить запись за {deleteData?.year} год
          <br />
          для учреждения "{deleteData?.name}"?
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setDeleteData(null)}>Отмена</Button>

          <Button
            color="error"
            onClick={() => {
              if (!deleteData) return;
              handleDelete(deleteData.id);
            }}
          >
            Удалить
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
