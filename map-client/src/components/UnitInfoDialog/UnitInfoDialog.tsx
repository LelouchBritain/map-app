import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Divider,
  Box,
  TableContainer,
  Paper,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from "@mui/material";
import { useFileStore } from "../../store/fileStore";
import type { IUnit } from "../../utils/zodValidator";

interface Props {
  unit: IUnit | null;
  open: boolean;
  onClose: () => void;
}

export default function UnitInfoDialog({ unit, open, onClose }: Props) {
  const stats = useFileStore((state) => state.content.stats);

  if (!unit) return null;

  const unitStats = stats
    .filter((x) => x.unitId === unit.id)
    .sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{unit.name}</DialogTitle>

      <DialogContent>
        <Typography>
          <b>Структура:</b> {unit.unitSpec}
        </Typography>

        <Typography>
          <b>Адрес:</b> {unit.adress}
        </Typography>

        {unit.coordinates && (
          <>
            <Typography>
              <b>Широта:</b> {unit.coordinates.latitude}
            </Typography>

            <Typography>
              <b>Долгота:</b> {unit.coordinates.longitude}
            </Typography>
          </>
        )}

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6">Статистика</Typography>

        {unitStats.length > 0 ? (
          unitStats.map((stat) => (
            <Box
              key={stat.year}
              sx={{
                border: 1,
                borderColor: "divider",
                borderRadius: 1,
                p: 2,
                mb: 2,
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: "600" }}>
                {stat.year} год
              </Typography>

              <TableContainer component={Paper} sx={{ mt: 1 }}>
                <Table size="small">
                  <TableBody>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600, width: "45%" }}>
                        Командир
                      </TableCell>
                      <TableCell>{stat.commander}</TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>
                        Личный состав
                      </TableCell>
                      <TableCell>{stat.totalPersonnel}</TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>Травмы</TableCell>
                      <TableCell>{stat.traumNum}</TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>Гибель</TableCell>
                      <TableCell>{stat.deathsNum}</TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>
                        Административные правонарушения
                      </TableCell>
                      <TableCell>{stat.adminOffNum}</TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>
                        Уголовные правонарушения
                      </TableCell>
                      <TableCell>{stat.crimOffNum}</TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>
                        Камеры видеонаблюдения
                      </TableCell>
                      <TableCell>{stat.securityCamNum}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          ))
        ) : (
          <Typography color="warning">Нет данных</Typography>
        )}
      </DialogContent>
    </Dialog>
  );
}
