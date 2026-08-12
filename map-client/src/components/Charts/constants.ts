import type { TMetric } from "./chartTypes";

export const metricItems = [
  {
    value: "adminOffNum",
    label: "Административные правонарушения",
  },
  {
    value: "crimOffNum",
    label: "Уголовные правонарушения",
  },
  {
    value: "traumNum",
    label: "Травмы",
  },
  {
    value: "deathsNum",
    label: "Гибель",
  },
  {
    value: "securityCamNum",
    label: "Камеры",
  },
  {
    value: "psycholigistsNum",
    label: "Психологи",
  },
] as const;

export const metricLabels = Object.fromEntries(
  metricItems.map((item) => [item.value, item.label]),
) as Record<TMetric, string>;
