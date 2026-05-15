import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function RadarChart({ data }) {
  if (!data || data.length === 0) return null;

  const avg = (key) =>
    data.reduce((acc, d) => acc + (Number(d[key]) || 0), 0) / data.length;


  const cobertura  = avg("cobertura_neta");
  const aprobacion = avg("aprobacion");
  const desercion  = avg("desercion");
  const repitencia = avg("repitencia");
  const matricula  = avg("tasa_matriculacion");

  const chartData = {
    labels: ["Cobertura neta", "Aprobación", "Matrícula 5–16", "Repitencia", "Deserción (inv.)"],
    datasets: [
      {
        label: "Índice educativo",
        data: [cobertura, aprobacion, matricula, repitencia, 100 - desercion],
        backgroundColor: "rgba(99,102,241,0.15)",
        borderColor: "#6366f1",
        borderWidth: 2,
        pointBackgroundColor: "#6366f1",
        pointBorderColor: "#0a0d14",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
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
        callbacks: {
          label: (ctx) => ` ${ctx.parsed.r.toFixed(2)}`,
        },
      },
    },
    scales: {
      r: {
        angleLines: { color: "rgba(255,255,255,0.06)" },
        grid: { color: "rgba(255,255,255,0.06)" },
        pointLabels: { color: "#64748b", font: { size: 11 } },
        ticks: {
          color: "#334155",
          backdropColor: "transparent",
          font: { size: 9 },
          stepSize: 20,
        },
        min: 0,
        max: 100,
      },
    },
  };

  return (
    <div style={{ height: 320 }}>
      <Radar data={chartData} options={options} />
    </div>
  );
}