import {
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { metrics, type ITableData } from "../../interfaces/IData";
import { useMemo, useState } from "react";
import { Line } from "react-chartjs-2";
import type { TDisplayMode } from "../Charts/chartTypes";
import { type ChartOptions } from "chart.js";
import Rating from "../Rating/Rating";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CommonInfo from "./CommonInfo/CommonInfo";
import InfoHover from "../InfoHover/InfoHover";

import "./OverallView.css";

interface Props {
  tableData: ITableData[];
}

export default function OverallView({ tableData }: Props) {
  const years = [...new Set(tableData.map((row) => row.year))].sort();
  const [displayMode, setDisplayMode] = useState<TDisplayMode>("relative");

  const grouped = useMemo(() => {
    return tableData.reduce(
      (acc, row) => {
        (acc[row.name] ??= []).push(row);
        return acc;
      },
      {} as Record<string, ITableData[]>,
    );
  }, [tableData]);

  const chartsData = metrics.map((metric) => ({
    key: metric.key,
    title: metric.title,
    data: {
      labels: years,
      datasets: Object.entries(grouped).map(([name, values], index) => ({
        label: name,
        data: years.map((year) => {
          const row = values.find((v) => v.year === year);

          if (!row) return null;

          return displayMode === "absolute"
            ? Number(row[metric.key])
            : (Number(row[metric.key]) / Number(row.totalPersonnel)) * 100;
        }),

        borderColor: `hsl(${(index * 360) / Object.keys(grouped).length},70%,50%)`,
        backgroundColor: `hsl(${(index * 360) / Object.keys(grouped).length},70%,50%)`,
      })),
    },
  }));

  const handleDisplayModeChange = (
    _: React.MouseEvent<HTMLElement>,
    value: TDisplayMode | null,
  ) => {
    if (value) {
      setDisplayMode(value);
    }
  };

  const lineOptions: ChartOptions<"line"> = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text:
          displayMode === "absolute"
            ? `Динамика показателя `
            : `Динамика показателя на 100 военнослужащих`,
      },
    },
  };

  return (
    <>
      <div className="overall">
        <Typography variant="h4" sx={{ margin: "20px  0" }}>
          Общая информация
        </Typography>
        <CommonInfo years={years} />

        <Typography
          variant="h4"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            margin: "20px 0",
          }}
        >
          Общий рейтинг
          <InfoHover
            elem={
              <IconButton size="small">
                <InfoOutlinedIcon fontSize="small" />
              </IconButton>
            }
          >
            <Typography variant="subtitle2">
              Как рассчитывается рейтинг
            </Typography>
            <Typography variant="subtitle2">
              Значения по умолчанию для данных:
            </Typography>
            <Typography variant="body2">
              • Нарушения вонской дисциплины - 1 балл
            </Typography>
            <Typography variant="body2">
              • Административные правонарушения - 2 балла
            </Typography>
            <Typography variant="body2">
              • Уголовное правонарушение - 10 баллов
            </Typography>
            <Typography variant="body2">• Легкие травмы - 2 балла</Typography>
            <Typography variant="body2">• Тяжелые травмы - 7 баллов</Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Данные значения можно изменить в режиме Редактирования.
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Итоговый рейтинг = сумма всех набранных баллов.
            </Typography>
          </InfoHover>
        </Typography>

        <Rating />

        <Typography variant="h4" sx={{ margin: "20px  0" }}>
          Динамика
        </Typography>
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
        <div className="line-charts">
          {chartsData
            .filter(
              (chart) =>
                displayMode === "absolute" || chart.key !== "totalPersonnel",
            )
            .map((chart) => (
              <div className="line-chart" key={chart.key}>
                <Typography variant="h6" sx={{ textAlign: "center" }}>
                  {chart.title}
                </Typography>

                <Line options={lineOptions} data={chart.data} />
              </div>
            ))}
        </div>
      </div>
    </>
  );
}
