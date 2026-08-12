import type { IData } from "../utils/zodValidator";

export const objEmptyData: IData = {
  units: [],
  stats: [],
};

export const EUnitSpec = {
  MINISTRY_OF_DEFENSE: "Министерство обороны",
  MATIONAL_GUARD: "Национальная гвардия",
  NATIONAL_SECURITY_COMMITTEE: "Комитет национальной безопасности",
  MINISTRY_OF_EMERGENCY_SITUATIONS: "Министерство по чрезвычайным ситуациям",
  EDUCATION: "Образование",
  EMPTY: "",
} as const;

export type TUnitSpec = (typeof EUnitSpec)[keyof typeof EUnitSpec];

export interface ITableData {
  id: number;
  year: number;
  name: string;
  commander: string;
  totalPersonnel: number;
  traumNum: number;
  deathsNum: number;
  adminOffNum: number;
  crimOffNum: number;
  securityCamNum: number;
  requiredCamNum: number;
  psycholigistsNum: number;
}

export const metrics = [
  {
    key: "totalPersonnel",
    title: "Личный состав",
  },
  {
    key: "adminOffNum",
    title: "Административные правонарушения",
  },
  {
    key: "crimOffNum",
    title: "Уголовные правонарушения",
  },
  {
    key: "traumNum",
    title: "Травмы",
  },
  {
    key: "deathsNum",
    title: "Гибель",
  },
  {
    key: "securityCamNum",
    title: "Камеры",
  },
] as const;
