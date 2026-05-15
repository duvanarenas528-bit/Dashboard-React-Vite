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

export default function LineChart({ data = [] }) {
  const chartData = {
    labels: data.map((d) => d.anio),
    datasets: [
      {
        label: "Cobertura Neta",
        data: data.map((d) => Number(d.cobertura_neta) || 0),
        borderColor: "#6366f1",
        backgroundColor: (ctx) => {
          const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 220);
          gradient.addColorStop(0, "rgba(99,102,241,0.35)");
          gradient.addColorStop(1, "rgba(99,102,241,0.01)");
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: "#6366f1",
        pointBorderColor: "#0a0d14",
        pointBorderWidth: 2,
        borderWidth: 2,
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
          label: (ctx) => ` Cobertura: ${ctx.parsed.y.toFixed(2)}%`,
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
          maxTicksLimit: 8,
          autoSkip: true,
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
      <Line data={chartData} options={options} />
    </div>
  );
}