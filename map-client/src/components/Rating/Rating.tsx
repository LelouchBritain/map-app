import { useEffect, useMemo, useState } from "react";
import type { ITableData } from "../../interfaces/IData";
import { getYears } from "../Charts/chartUtils";
import { getTableData } from "../../utils/utils";
import { useFileStore } from "../../store/fileStore";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { useModeStore } from "../../store/modeStore";
import { Bubble } from "react-chartjs-2";

import "./Rating.css";

const ratingMetrics = [
  {
    key: "name",
    title: "Учреждение",
  },
  {
    key: "totalRisk",
    title: "Общий риск",
  },
  {
    key: "criminalRisk",
    title: "Криминальный риск",
  },
  {
    key: "traumatism",
    title: "Травматизм",
  },
] as const;

interface IWeightsFormData {
  adminOffWeight: string;
  crimOffWeight: string;
  traumWeight: string;
  deathWeight: string;
}

const defaultWeightsForm = {
  adminOffWeight: "2",
  crimOffWeight: "10",
  traumWeight: "2",
  deathWeight: "10",
};

const bubbleOptions = {
  responsive: true,
  maintainAspectRatio: false,

  scales: {
    x: {
      title: {
        display: true,
        text: "Криминальный риск",
      },
      beginAtZero: true,
    },

    y: {
      title: {
        display: true,
        text: "Травматизм",
      },
      beginAtZero: true,
    },
  },
  plugins: {
    tooltip: {
      callbacks: {
        label(context: any) {
          const p = context.raw;

          return [
            p.name,
            `Общий риск: ${p.totalRisk}`,
            `Криминальный: ${p.x}`,
            `Травматизм: ${p.y}`,
            `Личный состав: ${p.personnel}`,
            `Адм.: ${p.admin}`,
            `Угол.: ${p.criminal}`,
            `Дисц.: ${p.discipline}`,
          ];
        },
      },
    },
  },
};

export default function Rating() {
  const [formData, setFormData] =
    useState<IWeightsFormData>(defaultWeightsForm);
  const [year, setYear] = useState<number | "">("");

  const data = useFileStore((state) => state.content);
  const mode = useModeStore((state) => state.mode);

  const tableData: ITableData[] = useMemo(() => getTableData(data), [data]);
  const years = useMemo(() => getYears(tableData), [tableData]);

  const handleYearChange = (event: SelectChangeEvent) => {
    setYear(Number(event.target.value));
  };

  useEffect(() => {
    if (!years.includes(year as number) && years.length > 0) {
      setYear(years[0]);
    }
  }, [years, year]);

  const riskData = useMemo(() => {
    const filteredData = tableData.filter((item) => item.year === year);

    const riskTableData = filteredData.map((data) => {
      const adminCf = Number(formData.adminOffWeight);
      const crimCf = Number(formData.crimOffWeight);
      const trCf = Number(formData.traumWeight);
      const deathCf = Number(formData.deathWeight);

      const criminalRisk =
        ((data.adminOffNum * adminCf + data.crimOffNum * crimCf) /
          data.totalPersonnel) *
        100;

      const traumatism =
        ((data.traumNum * trCf + data.deathsNum * deathCf) /
          data.totalPersonnel) *
        100;

      const totalRisk = criminalRisk + traumatism;

      return {
        name: data.name,
        totalRisk: Number(totalRisk.toFixed(3)),
        criminalRisk: Number(criminalRisk.toFixed(3)),
        traumatism: Number(traumatism.toFixed(3)),
        personnel: data.totalPersonnel,
        admin: data.adminOffNum,
        criminal: data.crimOffNum,
        trauma: data.traumNum,
        death: data.deathsNum,
      };
    });
    return riskTableData.sort((a, b) => b.totalRisk - a.totalRisk);
  }, [tableData, year, formData]);

  useEffect(() => {
    console.table(
      riskData.map((item) => ({
        name: item.name,
        personnel: item.personnel,
        r: 5 + item.personnel / 300,
      })),
    );
  }, [riskData, tableData]);

  const bubbleData = useMemo(() => {
    const minPersonnel = Math.min(...riskData.map((x) => x.personnel));
    const maxPersonnel = Math.max(...riskData.map((x) => x.personnel));
    return {
      datasets: [
        {
          label: "Воинские учреждения",
          data: riskData.map((item) => ({
            x: item.criminalRisk,
            y: item.traumatism,
            r:
              6 +
              ((item.personnel - minPersonnel) /
                (maxPersonnel - minPersonnel || 1)) *
                20,

            name: item.name,

            totalRisk: item.totalRisk,

            personnel: item.personnel,

            admin: item.admin,
            criminal: item.criminal,
            trauma: item.trauma,
            death: item.death,
          })),
          backgroundColor: "#7cb45e69",
        },
      ],
    };
  }, [riskData]);
  return (
    <>
      <Typography variant="h5">Таблица риска</Typography>
      <FormControl fullWidth sx={{ marginBottom: "20px" }}>
        <InputLabel id="demo-simple-select-label">Год</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={String(year) ?? ""}
          label="Год"
          onChange={handleYearChange}
        >
          {years.map((year) => (
            <MenuItem key={year} value={year}>
              {year}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <div className="rating">
        {mode === "edit" && (
          <>
            <div className="weights-form-container">
              <Typography sx={{ marginBottom: "20px" }}>
                Укажите веса
              </Typography>
              <div className="weights-form">
                <TextField
                  className="weight-field"
                  type="number"
                  label="Адм. пр-нарушения"
                  value={formData.adminOffWeight}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      adminOffWeight: e.target.value,
                    });
                  }}
                />

                <TextField
                  className="weight-field"
                  type="number"
                  label="Уг. пр-нарушения"
                  value={formData.crimOffWeight}
                  onChange={(e) => {
                    setFormData({ ...formData, crimOffWeight: e.target.value });
                  }}
                />

                <TextField
                  className="weight-field"
                  type="number"
                  label="Травмы"
                  value={formData.traumWeight}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      traumWeight: e.target.value,
                    });
                  }}
                />

                <TextField
                  className="weight-field"
                  type="number"
                  label="Гибель"
                  value={formData.deathWeight}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      deathWeight: e.target.value,
                    });
                  }}
                />
              </div>
            </div>
          </>
        )}
      </div>

      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead
            sx={{
              backgroundColor: "#3bb564",
            }}
          >
            <TableRow>
              {ratingMetrics.map((metric, index) => (
                <TableCell
                  key={metric.key}
                  align={index !== 0 ? "center" : "left"}
                  sx={{ color: "white", fontWeight: 700 }}
                >
                  {metric.title}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {riskData.map((row) => (
              <TableRow
                sx={{
                  "&:nth-of-type(even)": {
                    backgroundColor: "#ebfff0",
                  },
                }}
                key={row.name}
              >
                <TableCell>{row.name}</TableCell>
                <TableCell align="center">
                  {row.totalRisk ? row.totalRisk : "-"}
                </TableCell>
                <TableCell align="center">
                  {row.criminalRisk ? row.criminalRisk : "-"}
                </TableCell>
                <TableCell align="center">
                  {row.traumatism ? row.traumatism : "-"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Paper
        sx={{
          mt: 3,
          p: 2,
          height: 500,
          width: "60%",
          minWidth: 500,
        }}
      >
        <Bubble options={bubbleOptions} data={bubbleData} />
      </Paper>
    </>
  );
}
