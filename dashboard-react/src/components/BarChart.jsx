import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const MUTED = "#475569";
const GRID = "rgba(255,255,255,0.05)";

export default function BarChart({ data = [] }) {
  const chartData = {
    labels: data.map((d) => d.departamento),
    datasets: [
      {
        label: "Deserción",
        data: data.map((d) => Number(d.desercion) || 0),
        backgroundColor: "rgba(244,63,94,0.75)",
        hoverBackgroundColor: "#f43f5e",
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1e293b",
        borderColor: "rgba(255,255,255,0.1)",
        borderWidth: 1,
        titleColor: "#94a3b8",
        bodyColor: "#f1f5f9",
        padding: 10,
        callbacks: {
          label: (ctx) => ` Deserción: ${ctx.parsed.y.toFixed(2)}%`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: MUTED,
          font: { size: 10 },
          maxRotation: 40,
          autoSkip: true,
          maxTicksLimit: 8,
        },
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
      <Bar data={chartData} options={options} />
    </div>
  );
}