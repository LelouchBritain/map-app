import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  type SelectChangeEvent,
} from "@mui/material";

import { metricItems } from "./constants";
import type { TMetric } from "./chartTypes";

interface Props {
  value: TMetric;
  onChange: (event: SelectChangeEvent) => void;
}

export default function MetricSelect({
  value,
  onChange,
}: Props) {
  return (
    <FormControl fullWidth sx={{ mt: 2 }}>
      <InputLabel>Показатель</InputLabel>

      <Select
        value={value}
        label="Показатель"
        onChange={onChange}
      >
        {metricItems.map((metric) => (
          <MenuItem
            key={metric.value}
            value={metric.value}
          >
            {metric.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}