import {
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Stack,
} from "@mui/material";

interface Props {
  institutions: string[];
  selected: string[];

  onToggle: (name: string) => void;

  onSelectAll: () => void;

  onClear: () => void;

  onInvert: () => void;
}

export default function InstitutionFilter({
  institutions,
  selected,
  onToggle,
  onSelectAll,
  onClear,
  onInvert,
}: Props) {
  return (
    <>
      <FormGroup
        sx={{
          mt: 2,
          maxHeight: 250,
          overflowY: "auto",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          border: 1,
          borderColor: "divider",
          borderRadius: 1,
          p: 1,
        }}
      >
        {institutions.map((name) => (
          <FormControlLabel
            key={name}
            label={name}
            control={
              <Checkbox
                checked={selected.includes(name)}
                onChange={() => onToggle(name)}
              />
            }
          />
        ))}
      </FormGroup>

      <Stack
        direction="row"
        spacing={1}
        sx={{ mt: 2, mb: 2 }}
      >
        <Button
          variant="outlined"
          onClick={onSelectAll}
        >
          Выбрать все
        </Button>

        <Button
          variant="outlined"
          onClick={onClear}
        >
          Снять все
        </Button>

        <Button
          variant="outlined"
          onClick={onInvert}
        >
          Инвертировать
        </Button>
      </Stack>
    </>
  );
}