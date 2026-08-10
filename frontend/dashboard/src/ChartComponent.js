import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Legend);

function ChartComponent({ data }) {
  const chartData = {
    labels: data.map((_, i) => i + 1),
    datasets: [
      {
        label: "Power",
        data: data.map(d => d.power),
        borderWidth: 2
      },
      {
        label: "Voltage",
        data: data.map(d => d.voltage),
        borderWidth: 2
      },
      {
        label: "Current",
        data: data.map(d => d.current),
        borderWidth: 2
      }
    ]
  };

  return <Line data={chartData} />;
}

export default ChartComponent;