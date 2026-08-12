import {
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from "@mui/material";
import { useEffect, useState, type SubmitEvent } from "react";
import { useModeStore } from "../../store/modeStore";
import { useFileStore } from "../../store/fileStore";
import { getNextDataId } from "../../utils/utils";

interface Props {
  setOpen: (isOpen: boolean) => void;
  dataId?: number;
}

interface IStatsFormData {
  year: string;
  commander: string;
  totalPersonnel: string;
  traumNum: string;
  deathsNum: string;
  adminOffNum: string;
  crimOffNum: string;
  securityCamNum: string;
  requiredCamNum: string;
  psycholigistsNum: string;
}

interface IErrors {
  year: string;
  commander: string;
  totalPersonnel: string;
  traumNum: string;
  deathsNum: string;
  adminOffNum: string;
  crimOffNum: string;
  securityCamNum: string;
  requiredCamNum: string;
  psycholigistsNum: string;
}

const emptyErrors: IErrors = {
  year: "",
  commander: "",
  totalPersonnel: "",
  traumNum: "",
  deathsNum: "",
  adminOffNum: "",
  crimOffNum: "",
  securityCamNum: "",
  requiredCamNum: "",
  psycholigistsNum: "",
};

const emptyStatsForm = {
  year: "",
  commander: "",
  totalPersonnel: "",
  traumNum: "",
  deathsNum: "",
  adminOffNum: "",
  crimOffNum: "",
  securityCamNum: "",
  requiredCamNum: "",
  psycholigistsNum: "",
};

export default function DataForm({ setOpen, dataId }: Props) {
  const mode = useModeStore((state) => state.mode);
  const { updateContent, content } = useFileStore((state) => state);
  const [formData, setFormData] = useState<IStatsFormData>(emptyStatsForm);
  const [errors, setErrors] = useState<IErrors>(emptyErrors);

  const [unitId, setUnitId] = useState<number>(content.units[0]?.id ?? 0);

  const hasDuplicateStats = (unitId: number, year: number) => {
    return content.stats.some(
      (stat) =>
        stat.id !== dataId && stat.unitId === unitId && stat.year === year,
    );
  };

  const validate = () => {
    const year = Number(formData.year);

    const newErrors = { ...emptyErrors };

    if (!formData.year.trim()) {
      newErrors.year = "Введите год";
    } else if (hasDuplicateStats(unitId, year)) {
      newErrors.year =
        "Нельзя создать две записи за один год для одного учреждения.";
    }

    const hasAnyData = [
      formData.commander,
      formData.totalPersonnel,
      formData.traumNum,
      formData.deathsNum,
      formData.adminOffNum,
      formData.crimOffNum,
      formData.securityCamNum,
      formData.requiredCamNum,
      formData.psycholigistsNum,
    ].some((value) => value.trim() !== "");

    if (!hasAnyData) {
      newErrors.commander = "Заполните хотя бы одно поле с данными.";
    }

    setErrors(newErrors);

    return Object.values(newErrors).every((v) => v === "");
  };

  const handleUnitChange = (event: SelectChangeEvent) => {
    setUnitId(Number(event.target.value));
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();

    if (!validate()) return;
    const stat = {
      id: dataId ?? getNextDataId(content.stats),
      unitId,
      year: Number(formData.year),

      commander:
        formData.commander.trim() === "" ? null : formData.commander.trim(),

      totalPersonnel:
        formData.totalPersonnel.trim() === ""
          ? null
          : Number(formData.totalPersonnel),

      traumNum:
        formData.traumNum.trim() === "" ? null : Number(formData.traumNum),

      deathsNum:
        formData.deathsNum.trim() === "" ? null : Number(formData.deathsNum),

      adminOffNum:
        formData.adminOffNum.trim() === ""
          ? null
          : Number(formData.adminOffNum),

      crimOffNum:
        formData.crimOffNum.trim() === "" ? null : Number(formData.crimOffNum),

      securityCamNum:
        formData.securityCamNum.trim() === ""
          ? null
          : Number(formData.securityCamNum),

      requiredCamNum:
        formData.requiredCamNum.trim() === ""
          ? null
          : Number(formData.requiredCamNum),

      psycholigistsNum:
        formData.psycholigistsNum.trim() === ""
          ? null
          : Number(formData.psycholigistsNum),
    };
    if (dataId) {
      // редактирование
      updateContent({
        ...content,
        stats: content.stats.map((item) => (item.id === dataId ? stat : item)),
      });
    } else {
      // создание
      updateContent({
        ...content,
        stats: [...content.stats, stat],
      });
    }
    setFormData({ ...emptyStatsForm });
    setErrors({ ...emptyErrors });
    setOpen(false);
  };

  const handleCancel = () => {
    setFormData({ ...emptyStatsForm });
    setOpen(false);
  };

  useEffect(() => {
    if (!dataId) return;

    const stat = content.stats.find((item) => item.id === dataId);

    if (!stat) return;

    setFormData({
      year: String(stat.year),
      commander: stat.commander ?? "",
      totalPersonnel: stat.totalPersonnel?.toString() ?? "",
      traumNum: stat.traumNum?.toString() ?? "",
      deathsNum: stat.deathsNum?.toString() ?? "",
      adminOffNum: stat.adminOffNum?.toString() ?? "",
      crimOffNum: stat.crimOffNum?.toString() ?? "",
      securityCamNum: stat.securityCamNum?.toString() ?? "",
      requiredCamNum: stat.requiredCamNum?.toString() ?? "",
      psycholigistsNum: stat.psycholigistsNum?.toString() ?? "",
    });

    setUnitId(stat.unitId);
  }, [dataId, content.stats]);
  return (
    <>
      <Box
        component="form"
        sx={{
          "& .MuiTextField-root": {
            display: "flex",
            flexDirection: "column",
            m: 1,
            width: "40ch",
          },
        }}
        noValidate
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <TextField
          required
          type="number"
          label="Год"
          value={formData.year}
          disabled={mode === "watch"}
          error={!!errors.year}
          helperText={errors.year}
          onChange={(e) => {
            setFormData({ ...formData, year: e.target.value });
            setErrors({
              ...errors,
              year: "",
            });
          }}
        />
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={String(unitId)}
          label="Воинская часть"
          onChange={handleUnitChange}
        >
          {content.units.map((unit) => (
            <MenuItem key={unit.id} value={unit.id}>
              {unit.name}
            </MenuItem>
          ))}
        </Select>
        <TextField
          required
          label="Командир"
          value={formData.commander}
          disabled={mode === "watch"}
          error={!!errors.commander}
          helperText={errors.commander}
          onChange={(e) => {
            setFormData({ ...formData, commander: e.target.value });
            setErrors({
              ...errors,
              commander: "",
            });
          }}
        />
        <TextField
          required
          type="number"
          label="Личный состав"
          value={formData.totalPersonnel}
          disabled={mode === "watch"}
          error={!!errors.totalPersonnel}
          helperText={errors.totalPersonnel}
          onChange={(e) => {
            setFormData({ ...formData, totalPersonnel: e.target.value });
            setErrors({
              ...errors,
              totalPersonnel: "",
            });
          }}
        />
        <TextField
          required
          type="number"
          label="Травмы"
          value={formData.traumNum}
          disabled={mode === "watch"}
          error={!!errors.traumNum}
          helperText={errors.traumNum}
          onChange={(e) => {
            setFormData({ ...formData, traumNum: e.target.value });
            setErrors({
              ...errors,
              traumNum: "",
            });
          }}
        />
        <TextField
          required
          type="number"
          label="Гибель"
          value={formData.deathsNum}
          disabled={mode === "watch"}
          error={!!errors.deathsNum}
          helperText={errors.deathsNum}
          onChange={(e) => {
            setFormData({ ...formData, deathsNum: e.target.value });
            setErrors({
              ...errors,
              deathsNum: "",
            });
          }}
        />
        <TextField
          required
          type="number"
          label="Административные нарушения"
          value={formData.adminOffNum}
          disabled={mode === "watch"}
          error={!!errors.adminOffNum}
          helperText={errors.adminOffNum}
          onChange={(e) => {
            setFormData({ ...formData, adminOffNum: e.target.value });
            setErrors({
              ...errors,
              adminOffNum: "",
            });
          }}
        />
        <TextField
          required
          type="number"
          label="Уголовные нарушения"
          value={formData.crimOffNum}
          disabled={mode === "watch"}
          error={!!errors.crimOffNum}
          helperText={errors.crimOffNum}
          onChange={(e) => {
            setFormData({ ...formData, crimOffNum: e.target.value });
            setErrors({
              ...errors,
              crimOffNum: "",
            });
          }}
        />
        <TextField
          required
          type="number"
          label="Камер"
          value={formData.securityCamNum}
          disabled={mode === "watch"}
          error={!!errors.securityCamNum}
          helperText={errors.securityCamNum}
          onChange={(e) => {
            setFormData({ ...formData, securityCamNum: e.target.value });
            setErrors({
              ...errors,
              securityCamNum: "",
            });
          }}
        />
        <TextField
          required
          type="number"
          label="Необходимо камер"
          value={formData.requiredCamNum}
          disabled={mode === "watch"}
          error={!!errors.requiredCamNum}
          helperText={errors.requiredCamNum}
          onChange={(e) => {
            setFormData({ ...formData, requiredCamNum: e.target.value });
            setErrors({
              ...errors,
              requiredCamNum: "",
            });
          }}
        />
        <TextField
          required
          type="number"
          label="Психологов"
          value={formData.psycholigistsNum}
          disabled={mode === "watch"}
          error={!!errors.psycholigistsNum}
          helperText={errors.psycholigistsNum}
          onChange={(e) => {
            setFormData({ ...formData, psycholigistsNum: e.target.value });
            setErrors({
              ...errors,
              psycholigistsNum: "",
            });
          }}
        />

        <div
          className="data-form-btns"
          style={{ padding: "10px", display: "flex", gap: "20px" }}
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
