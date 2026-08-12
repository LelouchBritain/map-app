import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  type SelectChangeEvent,
} from "@mui/material";

interface Props {
  years: number[];
  value: number | "";
  onChange: (event: SelectChangeEvent) => void;
}

export default function YearSelect({
  years,
  value,
  onChange,
}: Props) {
  return (
    <FormControl fullWidth>
      <InputLabel>Год</InputLabel>

      <Select
        value={String(value)}
        label="Год"
        onChange={onChange}
      >
        {years.map((year) => (
          <MenuItem
            key={year}
            value={year}
          >
            {year}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}