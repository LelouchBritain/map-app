import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  type SelectChangeEvent,
} from "@mui/material";

import type { TChartType } from "./chartTypes";

interface Props {
  value: TChartType;
  onChange: (event: SelectChangeEvent) => void;
}

export default function ChartTypeSelect({
  value,
  onChange,
}: Props) {
  return (
    <FormControl fullWidth sx={{ mt: 2 }}>
      <InputLabel>Тип графика</InputLabel>

      <Select
        value={value}
        label="Тип графика"
        onChange={onChange}
      >
        <MenuItem value="bar">
          Вертикальная столбчатая диаграмма
        </MenuItem>

        <MenuItem value="pie">
          Круговая диаграмма
        </MenuItem>
      </Select>
    </FormControl>
  );
}