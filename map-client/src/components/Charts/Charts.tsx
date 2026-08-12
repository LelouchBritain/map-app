import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { Bar, Line, Pie } from "react-chartjs-2";
import type { ChartOptions } from "chart.js";
import type {
  TChartType,
  TDataMode,
  TDisplayMode,
  TMetric,
} from "./chartTypes";
import {
  getChartColors,
  getChartValues,
  getFilteredData,
  getInstitutionNames,
  getMetricValue,
  getYears,
} from "./chartUtils";
import { metricItems, metricLabels } from "./constants";
import type { ITableData } from "../../interfaces/IData";

import "./Charts.css";

interface Props {
  tableData: ITableData[];
}

export default function Charts({ tableData }: Props) {
  // ===========================
  // State
  // ===========================
  const [year, setYear] = useState<number | "">("");
  const [chartType, setChartType] = useState<TChartType>("bar");
  const [metric, setMetric] = useState<TMetric>("adminOffNum");
  const [displayMode, setDisplayMode] = useState<TDisplayMode>("relative");
  const [dataMode, setDataMode] = useState<TDataMode>("yearly");
  const [selectedInstitutions, setSelectedInstitutions] = useState<string[]>(
    [],
  );

  // ===========================
  // Memo
  // ===========================
  const years = useMemo(() => getYears(tableData), [tableData]);

  const allInstitutions = useMemo(
    () => getInstitutionNames(tableData),
    [tableData],
  );

  const filteredData = useMemo(
    () => getFilteredData(tableData, year, metric, displayMode),
    [tableData, year, metric, displayMode],
  );

  const chartColors = useMemo(
    () => getChartColors(filteredData.length),
    [filteredData.length],
  );

  const values = useMemo(
    () => getChartValues(filteredData, metric, displayMode),
    [filteredData, metric, displayMode],
  );
  const chartData = useMemo(
    () => ({
      labels: filteredData.map((item) => item.name),
      datasets: [
        {
          label:
            displayMode === "absolute"
              ? metricLabels[metric]
              : `${metricLabels[metric]} на 100 в.с.`,
          data: values,
          backgroundColor: chartColors,
          borderColor: chartColors,
          borderWidth: 1,
        },
      ],
    }),
    [filteredData, metric, values, chartColors, displayMode],
  );

  const lineChartData = useMemo(() => {
    const grouped = new Map<string, ITableData[]>();

    tableData.forEach((item) => {
      if (!grouped.has(item.name)) {
        grouped.set(item.name, []);
      }

      grouped.get(item.name)!.push(item);
    });

    const count = Math.max(selectedInstitutions.length, 1);

    return {
      labels: years,
      datasets: [...grouped.entries()]
        .filter(([name]) => selectedInstitutions.includes(name))
        .map(([name, values], index) => ({
          label: name,
          data: years.map((year) => {
            const row = values.find((v) => v.year === year);

            if (!row) return null;

            return getMetricValue(row, metric, displayMode);
          }),
          borderColor: `hsl(${(index * 360) / count},70%,50%)`,
          backgroundColor: `hsl(${(index * 360) / count},70%,50%)`,
        })),
    };
  }, [tableData, years, metric, displayMode, selectedInstitutions]);

  // ===========================
  // Effects
  // ===========================
  useEffect(() => {
    setSelectedInstitutions(allInstitutions);
  }, [allInstitutions]);

  useEffect(() => {
    if (!years.includes(year as number) && years.length > 0) {
      setYear(years[0]);
    }
  }, [years, year]);

  // ===========================
  // Chart.js options
  // ===========================
  const chartTitle =
    displayMode === "absolute"
      ? `Сравнение по показателю «${metricLabels[metric]}»`
      : `Сравнение по показателю «${metricLabels[metric]}» на 100 военнослужащих`;

  const barOptions: ChartOptions<"bar"> = {
    responsive: true,

    plugins: {
      legend: {
        position: "top",
      },

      title: {
        display: true,
        text: chartTitle,
      },
    },

    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const pieOptions: ChartOptions<"pie"> = {
    responsive: true,

    plugins: {
      legend: {
        position: "right",
      },

      title: {
        display: true,
        text: chartTitle,
      },
    },
  };

  const lineOptions: ChartOptions<"line"> = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text:
          displayMode === "absolute"
            ? `Динамика показателя «${metricLabels[metric]}»`
            : `Динамика показателя «${metricLabels[metric]}» на 100 военнослужащих`,
      },
    },
  };

  // ===========================
  // Handlers
  // ===========================
  const handleYearChange = (event: SelectChangeEvent) => {
    setYear(Number(event.target.value));
  };

  const handleChartTypeChange = (event: SelectChangeEvent) => {
    setChartType(event.target.value as TChartType);
  };

  const handleMetricChange = (event: SelectChangeEvent) => {
    setMetric(event.target.value as TMetric);
  };

  const handleDisplayModeChange = (
    _: React.MouseEvent<HTMLElement>,
    value: TDisplayMode | null,
  ) => {
    if (value) {
      setDisplayMode(value);
    }
  };

  const handleDataModeChange = (
    _: React.MouseEvent<HTMLElement>,
    value: TDataMode | null,
  ) => {
    if (value) {
      setDataMode(value);
    }
  };

  const handleInstitutionToggle = (name: string) => {
    setSelectedInstitutions((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name],
    );
  };

  // ===========================
  // Reusable JSX
  // ===========================
  const metricSelect = (
    <FormControl fullWidth sx={{ mt: 2 }}>
      <InputLabel>Показатель</InputLabel>

      <Select value={metric} label="Показатель" onChange={handleMetricChange}>
        {metricItems.map((item) => (
          <MenuItem key={item.value} value={item.value}>
            {item.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );

  // ===========================
  // Render
  // ===========================

  return (
    <>
      <ToggleButtonGroup
        exclusive
        fullWidth
        color="primary"
        value={displayMode}
        onChange={handleDisplayModeChange}
        sx={{ mt: 2, "& .MuiToggleButton-root": { textTransform: "none" } }}
      >
        <ToggleButton value="absolute">Абсолютные значения</ToggleButton>

        <ToggleButton value="relative">На 100 военнослужащих</ToggleButton>
      </ToggleButtonGroup>

      <ToggleButtonGroup
        exclusive
        fullWidth
        color="primary"
        value={dataMode}
        onChange={handleDataModeChange}
        sx={{ mt: 2, "& .MuiToggleButton-root": { textTransform: "none" } }}
      >
        <ToggleButton value="yearly"> Разделение по годам</ToggleButton>

        <ToggleButton value="allTime">За все время</ToggleButton>
      </ToggleButtonGroup>

      <div className="charts">
        {dataMode === "yearly" && (
          <>
            <FormControl fullWidth>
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
            <FormControl fullWidth sx={{ mt: 2 }}>
              <InputLabel>Тип графика</InputLabel>

              <Select
                value={chartType}
                label="Тип графика"
                onChange={handleChartTypeChange}
              >
                <MenuItem value="bar">
                  Вертикальная столбчатая диаграмма
                </MenuItem>

                <MenuItem value="pie">Круговая диаграмма</MenuItem>
              </Select>
            </FormControl>

            {metricSelect}

            <div
              className="chart"
              style={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div
                className="chart-container"
                style={{
                  width: "100%",
                  maxWidth: 900,
                  height: 500,
                }}
              >
                {filteredData.length === 0 ? (
                  <Typography align="center" sx={{ mt: 5 }}>
                    Нет данных за выбранный год
                  </Typography>
                ) : chartType === "bar" ? (
                  <Bar key="bar" data={chartData} options={barOptions} />
                ) : (
                  <Pie key="pie" data={chartData} options={pieOptions} />
                )}
              </div>
            </div>
          </>
        )}

        {dataMode === "allTime" && (
          <>
            {metricSelect}

            <div
              className="chart"
              style={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div
                className="chart-container"
                style={{
                  width: "100%",
                  maxWidth: 900,
                  height: 500,
                }}
              >
                {tableData.length <= 0 ? (
                  <Typography align="center" sx={{ mt: 5 }}>
                    Нет данных за выбранный год
                  </Typography>
                ) : (
                  <>
                    <FormGroup
                      sx={{
                        mt: 2,
                        maxHeight: 250,
                        overflowY: "auto",
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fit, minmax(250px, 1fr))",
                        border: 1,
                        borderColor: "divider",
                        borderRadius: 1,
                        p: 1,
                      }}
                    >
                      {allInstitutions.map((name) => (
                        <FormControlLabel
                          key={name}
                          control={
                            <Checkbox
                              checked={selectedInstitutions.includes(name)}
                              onChange={() => handleInstitutionToggle(name)}
                            />
                          }
                          label={name}
                        />
                      ))}
                    </FormGroup>
                    <Stack direction="row" spacing={1} sx={{ mt: 2, mb: 2 }}>
                      <Button
                        variant="outlined"
                        onClick={() => setSelectedInstitutions(allInstitutions)}
                      >
                        Выбрать все
                      </Button>

                      <Button
                        variant="outlined"
                        onClick={() => setSelectedInstitutions([])}
                      >
                        Снять все
                      </Button>

                      <Button
                        variant="outlined"
                        onClick={() =>
                          setSelectedInstitutions(
                            allInstitutions.filter(
                              (name) => !selectedInstitutions.includes(name),
                            ),
                          )
                        }
                      >
                        Инвертировать
                      </Button>
                    </Stack>
                    <Line
                      key="line"
                      options={lineOptions}
                      data={lineChartData}
                    />
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
