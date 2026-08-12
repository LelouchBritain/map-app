import type { ChartOptions } from "chart.js";

export function createBarOptions(title: string): ChartOptions<"bar"> {
  return {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: title,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };
}

export function createPieOptions(title: string): ChartOptions<"pie"> {
  return {
    responsive: true,
    plugins: {
      legend: {
        position: "right",
      },
      title: {
        display: true,
        text: title,
      },
    },
  };
}

export function createLineOptions(title: string): ChartOptions<"line"> {
  return {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: title,
      },
    },
  };
}
