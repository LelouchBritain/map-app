import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Paper,
} from "@mui/material";
import { useFileStore } from "../../../store/fileStore";
import { useMemo } from "react";
import { getTableData } from "../../../utils/utils";
import { metrics, type ITableData } from "../../../interfaces/IData";
import type { IUnit } from "../../../utils/zodValidator";

interface Props {
  years: number[];
}

const getTotalUnits = (units: IUnit[]) => {
  return units.length;
};

export default function CommonInfo({ years }: Props) {
  const content = useFileStore((state) => state.content);
  const tableData: ITableData[] = useMemo(
    () => getTableData(content),
    [content],
  );

  const table = metrics.map((metric) => ({
    metric: metric.title,
    values: years.map((year) => {
      const dataByYear = tableData.filter((item) => item.year === year);
      const metricArr = dataByYear.map((data) => Number(data[metric.key]));
      const sum = metricArr.reduce((acc, num) => acc + num, 0);
      return sum;
    }),
  }));
  const totalUnitsNum: number = useMemo(() => {
    return getTotalUnits(content.units);
  }, [content]);
  return (
    <>
      <div className="overall-common">
        <Typography className="overall-text">
          Всего учреждений:{" "}
          <span className="overall-data">{totalUnitsNum}</span>
        </Typography>
        <Typography className="overall-text">
          Данные суммированные по годам:
        </Typography>
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 3,
            boxShadow: 3,
          }}
        >
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: "primary.main",
                }}
              >
                <TableCell sx={{ color: "white", fontWeight: 700 }}>
                  Показатель
                </TableCell>

                {years.map((year) => (
                  <TableCell
                    key={year}
                    align="center"
                    sx={{
                      color: "white",
                      fontWeight: 700,
                    }}
                  >
                    {year}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {table.map((row) => (
                <TableRow
                  key={row.metric}
                  sx={{
                    "&:nth-of-type(even)": {
                      backgroundColor: "#ebfaff",
                    },
                  }}
                >
                  <TableCell sx={{ fontWeight: 600 }}>{row.metric}</TableCell>

                  {row.values.map((value, index) => (
                    <TableCell key={index} align="center">
                      {value}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </>
  );
}
