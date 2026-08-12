import {
  Box,
  Button,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { EUnitSpec, type TUnitSpec } from "../../interfaces/IData";
import { useEffect, useState, type SubmitEvent } from "react";
import { useFileStore } from "../../store/fileStore";
import { getNextDataId } from "../../utils/utils";
import { useNotificationStore } from "../../store/notificationStore";
import type { IUnit } from "../../utils/zodValidator";

interface Props {
  onClose: () => void;
  unit?: IUnit;
}

interface IUnitFormData {
  name: string;
  unitSpec: TUnitSpec;
  adress: string;
  latitude: string;
  longitude: string;
}

interface IErrors {
  name: string;
  adress: string;
}

const emptyErrors: IErrors = {
  name: "",
  adress: "",
};

const emptyUnitForm: IUnitFormData = {
  name: "",
  unitSpec: EUnitSpec.EMPTY,
  adress: "",
  latitude: "",
  longitude: "",
};

export default function UnitForm({ onClose, unit }: Props) {
  const [formData, setFormData] = useState<IUnitFormData>({ ...emptyUnitForm });

  const { content, updateContent } = useFileStore((state) => state);

  const show = useNotificationStore((state) => state.show);

  const [errors, setErrors] = useState<IErrors>(emptyErrors);

  const handleSelectChange = (e: SelectChangeEvent) => {
    setFormData({ ...formData, unitSpec: e.target.value as TUnitSpec });
  };

  const handleCancel = () => {
    setFormData(emptyUnitForm);
    onClose();
  };

  const validate = () => {
    const newErrors: IErrors = {
      name: "",
      adress: "",
    };

    const normalizedName = formData.name.trim().toLowerCase();

    const isNameUnique = !content.units.some(
      (item) =>
        item.id !== unit?.id &&
        item.name.trim().toLowerCase() === normalizedName,
    );
    if (!isNameUnique) {
      show("Такое учреждение уже есть!", "error");
      return;
    }

    if (!formData.adress.trim()) {
      newErrors.adress = "Введите адрес";
    }

    setErrors(newErrors);

    if (
      (formData.latitude && !formData.longitude) ||
      (formData.longitude && !formData.latitude)
    ) {
      show(
        "Заполните широту и долготу, либо оставьте оба поля пустыми!",
        "error",
      );
      return;
    }

    return Object.values(newErrors).every((value) => value === "");
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();

    if (!validate()) return;

    if (unit) {
      updateContent({
        ...content,
        units: content.units.map((item) =>
          item.id === unit.id
            ? {
                ...item,
                name: formData.name.trim(),
                unitSpec: formData.unitSpec,
                adress: formData.adress.trim(),
                coordinates:
                  formData.longitude && formData.latitude
                    ? {
                        longitude: Number(formData.longitude.trim()),
                        latitude: Number(formData.latitude.trim()),
                      }
                    : null,
              }
            : item,
        ),
      });
    } else {
      // создание
      updateContent({
        ...content,
        units: [
          ...content.units,
          {
            id: getNextDataId(content.units),
            name: formData.name,
            unitSpec: formData.unitSpec,
            adress: formData.adress,
            coordinates:
              formData.longitude && formData.latitude
                ? {
                    longitude: Number(formData.longitude.trim()),
                    latitude: Number(formData.latitude.trim()),
                  }
                : null,
          },
        ],
      });
    }

    setFormData(emptyUnitForm);
    setErrors(emptyErrors);
    onClose();
  };
  useEffect(() => {
    if (!unit) return;

    setFormData({
      name: unit.name,
      unitSpec: unit.unitSpec,
      adress: unit.adress,
      latitude:
        unit.coordinates === null ? "" : unit.coordinates.latitude.toString(),
      longitude:
        unit.coordinates === null ? "" : unit.coordinates.longitude.toString(),
    });
    setErrors({ ...emptyErrors });
  }, [unit]);

  return (
    <>
      <Box
        component="form"
        sx={{
          "& .MuiTextField-root": {
            display: "flex",
            flexDirection: "column",
            m: 1,
            width: "400px",
          },
        }}
        noValidate
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <TextField
          required
          id="outlined-required"
          label="Название"
          value={formData.name}
          error={!!errors.name}
          helperText={errors.name}
          onChange={(e) => {
            setFormData({ ...formData, name: e.target.value });
            setErrors({
              ...errors,
              name: "",
            });
          }}
        />
        <InputLabel id="demo-simple-select-label">
          Структура учреждения
        </InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={formData.unitSpec}
          label="Структура учреждения"
          onChange={handleSelectChange}
          sx={{
            width: "400px",
            marginLeft: "8px",
          }}
        >
          {Object.values(EUnitSpec).map((value) => (
            <MenuItem value={value}>{value}</MenuItem>
          ))}
        </Select>
        <TextField
          required
          id="outlined-required"
          label="Адресс"
          value={formData.adress}
          error={!!errors.adress}
          helperText={errors.adress}
          onChange={(e) => {
            setFormData({ ...formData, adress: e.target.value });
            setErrors({
              ...errors,
              adress: "",
            });
          }}
        />
        <Typography>Локация</Typography>
        <div className="unit-form-location" style={{ display: "flex" }}>
          <TextField
            type="number"
            id="outlined-required"
            label="Широта"
            value={formData.latitude}
            onChange={(e) => {
              setFormData({ ...formData, latitude: e.target.value });
            }}
          />
          <TextField
            type="number"
            id="outlined-required"
            label="Долгота"
            value={formData.longitude}
            onChange={(e) => {
              setFormData({ ...formData, longitude: e.target.value });
            }}
          />
        </div>
        <div
          className="unit-form-btns"
          style={{ display: "flex", gap: "20px", padding: "10px" }}
        >
          <Button type="submit" color="success" variant="outlined">
            Сохранить
          </Button>
          <Button color="warning" variant="outlined" onClick={handleCancel}>
            Отмена
          </Button>
        </div>
      </Box>
    </>
  );
}
