import type { ITableData } from "../../interfaces/IData";

export type TDisplayMode = "absolute" | "relative";

export type TChartType = "bar" | "pie";

export type TDataMode = "yearly" | "allTime";

export type TMetric =
  | "securityCamNum"
  | "adminOffNum"
  | "traumNum"
  | "deathsNum"
  | "psycholigistsNum"
  | "totalPersonnel";

export interface IChartProps {
  tableData: ITableData[];
}
