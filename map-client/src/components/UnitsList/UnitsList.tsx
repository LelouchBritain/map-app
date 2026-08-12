import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import AdjustIcon from "@mui/icons-material/Adjust";
import { useModeStore } from "../../store/modeStore";
import { useState, type Dispatch, type SetStateAction } from "react";
import UnitForm from "./UnitForm";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { useFileStore } from "../../store/fileStore";
import DeleteIcon from "@mui/icons-material/Delete";
import UnitInfoDialog from "../UnitInfoDialog/UnitInfoDialog";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import type { ISortedUnits } from "../../pages/MainPage/MainPage";

import "./UnitsList.css";
import type { IUnit } from "../../utils/zodValidator";

interface Props {
  sortedUnits: ISortedUnits;
  selectedUnitId: number | null;
  setSelectedUnitId: Dispatch<SetStateAction<number | null>>;
  tempPosition: L.LatLng | null;
  setTempPosition: Dispatch<SetStateAction<L.LatLng | null>>;
  setFocusedUnitId: Dispatch<SetStateAction<number | null>>;
}

export default function UnitsList({
  sortedUnits,
  selectedUnitId,
  setSelectedUnitId,
  tempPosition,
  setTempPosition,
  setFocusedUnitId,
}: Props) {
  const mode = useModeStore((state) => state.mode);
  const { updateContent, content } = useFileStore((state) => state);

  const [open, setOpen] = useState(false);
  const [deleteUnit, setDeleteUnit] = useState<IUnit | null>(null);
  const [editedUnit, setEditedUnit] = useState<IUnit | null>(null);

  const [infoUnit, setInfoUnit] = useState<IUnit | null>(null);

  const handleClose = () => {
    setOpen(false);
  };

  const handleUnmarkedPress = (id: number) => {
    setSelectedUnitId(id);
    setTempPosition(null);
  };

  const handleMarkCancel = () => {
    setSelectedUnitId(null);
    setTempPosition(null);
  };

  const handleMarkPoint = () => {
    if (!tempPosition) return;
    console.log(tempPosition);

    updateContent({
      ...content,
      units: content.units.map((unit) => {
        if (unit.id !== selectedUnitId) return unit;

        return {
          ...unit,
          coordinates: {
            latitude: tempPosition.lat,
            longitude: tempPosition.lng,
          },
        };
      }),
    });
    setSelectedUnitId(null);
    setTempPosition(null);
  };

  const handleDelete = (unitId: number) => {
    updateContent({
      ...content,
      units: content.units.filter((unit) => unit.id !== unitId),
      stats: content.stats.filter((stat) => stat.unitId !== unitId),
    });

    if (selectedUnitId === unitId) {
      setSelectedUnitId(null);
      setTempPosition(null);
    }
  };

  const handleEditUnmarkedClick = (unit: IUnit) => {
    setSelectedUnitId(null);
    setTempPosition(null);
    setEditedUnit(unit);
  };

  return (
    <>
      <div className="units">
        {mode === "edit" && (
          <>
            <Button onClick={() => setOpen(true)} variant="contained" fullWidth>
              + Добавить учреждение
            </Button>
            <Dialog open={open} onClose={handleClose} fullWidth>
              <DialogTitle>Создание годовых данных</DialogTitle>
              <DialogContent>
                <UnitForm onClose={() => setOpen(false)} />
              </DialogContent>
            </Dialog>
          </>
        )}
        {/* Помеченные учреждения */}
        <div className="list marked-list" style={{ padding: "10px 0" }}>
          <Typography sx={{ fontWeight: 600 }} variant="button">
            Помеченные учреждения
          </Typography>
          {sortedUnits.withCoordinates.length > 0 ? (
            <List className="units-list">
              {sortedUnits.withCoordinates.map((unit) => (
                <ListItem
                  disablePadding
                  key={unit.id}
                  secondaryAction={
                    mode === "edit" && (
                      <IconButton
                        color="error"
                        onClick={() => setDeleteUnit(unit)}
                        size="small"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    )
                  }
                >
                  <ListItemButton
                    onClick={() => {
                      if (mode === "watch") {
                        setInfoUnit(unit);
                      } else {
                        setEditedUnit(unit);
                      }
                    }}
                  >
                    <ListItemIcon
                      onClick={(e) => {
                        e.stopPropagation();
                        setFocusedUnitId(unit.id);
                      }}
                      sx={{ cursor: "pointer" }}
                    >
                      <AdjustIcon
                        sx={{
                          cursor: "pointer",
                          transition: "transform .2s ease, color .2s ease",
                          "&:hover": {
                            color: "primary.main",
                            transform: "scale(1.2)",
                          },
                        }}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={unit.name}
                      sx={{
                        "& .MuiTypography-root": {
                          display: "-webkit-box",
                          WebkitBoxOrient: "vertical",
                          WebkitLineClamp: 2,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          wordBreak: "break-word",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography color="textDisabled" sx={{ fontStyle: "italic" }}>
              Список пуст
            </Typography>
          )}
        </div>

        {/* Непомеченные учреждения */}
        <div className="list" style={{ padding: "10px 0" }}>
          <Typography sx={{ fontWeight: 600 }} variant="button">
            Непомеченные учреждения
          </Typography>
          {sortedUnits.withoutCoordinates.length > 0 ? (
            <List className="units-list">
              {sortedUnits.withoutCoordinates.map((unit) => (
                <ListItem
                  key={unit.id}
                  disablePadding
                  secondaryAction={
                    mode === "edit" && (
                      <>
                        <IconButton
                          color="error"
                          size="small"
                          onClick={() => setDeleteUnit(unit)}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          color="warning"
                          size="small"
                          onClick={() => handleEditUnmarkedClick(unit)}
                        >
                          <ModeEditIcon fontSize="small" />
                        </IconButton>
                      </>
                    )
                  }
                >
                  <ListItemButton
                    onClick={() => {
                      if (mode === "watch") {
                        setInfoUnit(unit);
                        return;
                      }

                      handleUnmarkedPress(unit.id);
                    }}
                  >
                    <ListItemText
                      primary={unit.name}
                      sx={{
                        "& .MuiTypography-root": {
                          width: "230px",
                          display: "-webkit-box",
                          WebkitBoxOrient: "vertical",
                          WebkitLineClamp: 2,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          wordBreak: "break-word",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography color="textDisabled" sx={{ fontStyle: "italic" }}>
              Список пуст
            </Typography>
          )}
        </div>
      </div>

      {selectedUnitId !== null && (
        <div className="new-mark-dialog">
          <Typography>Выберите точку на карте</Typography>
          <div className="new-mark-btns">
            <Button
              size="small"
              variant="outlined"
              color="success"
              onClick={handleMarkPoint}
              disabled={!tempPosition}
            >
              <CheckIcon />
            </Button>
            <Button
              size="small"
              variant="outlined"
              color="error"
              onClick={handleMarkCancel}
            >
              <CloseIcon />
            </Button>
          </div>
        </div>
      )}
      <UnitInfoDialog
        open={!!infoUnit}
        unit={infoUnit}
        onClose={() => setInfoUnit(null)}
      />

      <Dialog open={!!deleteUnit} onClose={() => setDeleteUnit(null)}>
        <DialogTitle>Удаление учреждения</DialogTitle>

        <DialogContent>
          Вы действительно хотите удалить "{deleteUnit?.name}"?
          <br />
          Будут также удалены все статистические данные.
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setDeleteUnit(null)}>Отмена</Button>

          <Button
            color="error"
            onClick={() => {
              if (!deleteUnit) return;

              handleDelete(deleteUnit.id);
              setDeleteUnit(null);
            }}
          >
            Удалить
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={!!editedUnit} onClose={() => setEditedUnit(null)}>
        <DialogTitle>Редактирование учреждения</DialogTitle>

        <DialogContent>
          <UnitForm
            onClose={() => setEditedUnit(null)}
            unit={editedUnit ?? undefined}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
