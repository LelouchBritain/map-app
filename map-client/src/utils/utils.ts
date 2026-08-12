import type { ITableData } from "../interfaces/IData";
import type { IData, IStat, IUnit } from "../utils/zodValidator";

export const cutName = (name: string): string => {
  if (name && name.trim().length > 0) {
    const nameArr = name
      .trim()
      .split(" ")
      .map((elem, index) => {
        if (index !== 0) {
          return elem[0] + ".";
        }
        return elem;
      });
    return nameArr.join(" ");
  } else {
    return "";
  }
};

export const getTableData = (data: IData): ITableData[] => {
  const unitsMap = new Map(data.units.map((unit) => [unit.id, unit]));
  return data.stats.map((stat) => {
    const unit = unitsMap.get(stat.unitId);

    if (!unit) {
      throw new Error(`Не найдено подразделение ${stat.unitId}`);
    }

    return {
      id: stat.id,
      year: stat.year,
      name: unit.name,
      commander: cutName(stat.commander as string),
      totalPersonnel: stat.totalPersonnel,
      traumNum: stat.traumNum,
      deathsNum: stat.deathsNum,
      adminOffNum: stat.adminOffNum,
      crimOffNum: stat.crimOffNum,
      securityCamNum: stat.securityCamNum,
      requiredCamNum: stat.requiredCamNum,
      psycholigistsNum: stat.psycholigistsNum,
    };
  }) as ITableData[];
};

export const getNextDataId = (data: IUnit[] | IStat[]) => {
  if (data.length <= 0) return 1;

  const numbers = data.map((data) => data.id);
  return Math.max(...numbers) + 1;
};
