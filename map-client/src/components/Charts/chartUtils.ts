
import type { ITableData } from "../../interfaces/IData";
import type { TDisplayMode, TMetric } from "./chartTypes";

export function getMetricValue(
  row: ITableData,
  metric: TMetric,
  displayMode: TDisplayMode,
) {
  return displayMode === "absolute"
    ? row[metric]
    : (row[metric] / row.totalPersonnel) * 100;
}

export function getChartColors(count: number) {
  return Array.from(
    { length: Math.max(count, 1) },
    (_, index) => `hsl(${(index * 360) / Math.max(count, 1)},70%,55%)`,
  );
}

export function getInstitutionNames(tableData: ITableData[]) {
  return [...new Set(tableData.map((item) => item.name))].sort();
}

export function getYears(tableData: ITableData[]) {
  return [...new Set(tableData.map((item) => item.year))].sort();
}

export function getFilteredData(
  tableData: ITableData[],
  year: number | "",
  metric: TMetric,
  displayMode: TDisplayMode,
) {
  return tableData
    .filter((item) => item.year === year)
    .sort(
      (a, b) =>
        getMetricValue(b, metric, displayMode) -
        getMetricValue(a, metric, displayMode),
    );
}

export function getChartValues(
  data: ITableData[],
  metric: TMetric,
  displayMode: TDisplayMode,
) {
  return data.map((item) => getMetricValue(item, metric, displayMode));
}
