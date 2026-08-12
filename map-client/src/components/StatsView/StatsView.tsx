import type { ITableData } from "../../interfaces/IData";

interface Props {
  data: ITableData | null;
}

export default function StatsView({ data }: Props) {
  if (!data) return null;

  return (
    <>
      <p>Год: {data.year}</p>
      <p>Командир: {data.commander}</p>
      <p>Личный состав: {data.totalPersonnel}</p>
      <p>Легкие рравмы: {data.traumNum}</p>
      <p>Тяжелые рравмы: {data.deathsNum}</p>
      <p>Административные правонарушения: {data.adminOffNum}</p>
      <p>Уголовные правонарушения: {data.crimOffNum}</p>
      <p>Камеры: {data.securityCamNum}</p>
      <p>Необходимые камеры: {data.requiredCamNum}</p>
      <p>Психологи: {data.psycholigistsNum}</p>
    </>
  );
}
