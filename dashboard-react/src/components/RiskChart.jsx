import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const MUTED = "#475569";
const GRID = "rgba(255,255,255,0.05)";

export default function RiskChart({ data = [] }) {
  const chartData = {
    labels: data.map((d) => d.anio),
    datasets: [
      {
        label: "Deserción",
        data: data.map((d) => Number(d.desercion) || 0),
        borderColor: "#f43f5e",
        backgroundColor: "rgba(244,63,94,0.08)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: "#f43f5e",
        pointBorderColor: "#0a0d14",
        pointBorderWidth: 2,
        borderWidth: 2,
      },
      {
        label: "Repitencia",
        data: data.map((d) => Number(d.REPITENCIA) || 0),
        borderColor: "#f59e0b",
        backgroundColor: "rgba(245,158,11,0.06)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: "#f59e0b",
        pointBorderColor: "#0a0d14",
        pointBorderWidth: 2,
        borderWidth: 2,
        borderDash: [5, 3],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top",
        align: "end",
        labels: {
          color: "#64748b",
          font: { size: 11 },
          boxWidth: 12,
          boxHeight: 3,
          usePointStyle: false,
          padding: 12,
        },
      },
      tooltip: {
        backgroundColor: "#1e293b",
        borderColor: "rgba(255,255,255,0.1)",
        borderWidth: 1,
        titleColor: "#94a3b8",
        bodyColor: "#f1f5f9",
        padding: 10,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: MUTED, font: { size: 10 }, maxTicksLimit: 8, autoSkip: true },
      },
      y: {
        grid: { color: GRID },
        border: { display: false, dash: [4, 4] },
        ticks: {
          color: MUTED,
          font: { size: 10 },
          callback: (v) => `${v}%`,
        },
      },
    },
  };

  return (
    <div style={{ height: 220 }}>
      <Line data={chartData} options={options} />
    </div>
  );
}