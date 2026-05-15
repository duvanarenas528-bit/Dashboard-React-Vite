import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = {
  aprobacion: "#10b981",
  desercion: "#f43f5e",
  otro: "#334155",
};

export default function PieChart({ data = [] }) {
  let aprobacion = 0;
  let desercion = 0;

  data.forEach((d) => {
    aprobacion += Number(d.aprobacion) || 0;
    desercion += Number(d.desercion) || 0;
  });

  const total = aprobacion + desercion;
  const otro = Math.max(0, total * 0.15);

  const chartData = {
    labels: ["Aprobación", "Deserción", "Otro"],
    datasets: [
      {
        data: [aprobacion, desercion, otro],
        backgroundColor: [COLORS.aprobacion, COLORS.desercion, COLORS.otro],
        borderColor: "#0a0d14",
        borderWidth: 3,
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1e293b",
        borderColor: "rgba(255,255,255,0.1)",
        borderWidth: 1,
        titleColor: "#94a3b8",
        bodyColor: "#f1f5f9",
        padding: 10,
      },
    },
  };

  const pct = (v) => (total ? ((v / (total + otro)) * 100).toFixed(1) : "0.0");

  const legendItems = [
    { label: "Aprobación", color: COLORS.aprobacion, pct: pct(aprobacion) },
    { label: "Deserción", color: COLORS.desercion, pct: pct(desercion) },
    { label: "Otro", color: COLORS.otro, pct: pct(otro) },
  ];

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, height: 220 }}>
      <div style={{ position: "relative", width: 160, height: 160, flexShrink: 0 }}>
        <Doughnut data={chartData} options={options} />
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        {legendItems.map((item) => (
          <div key={item.label}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 12, color: "#94a3b8", display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: item.color, display: "inline-block" }} />
                {item.label}
              </span>
              <span style={{ fontSize: 12, fontWeight: 600, color: "#f1f5f9" }}>{item.pct}%</span>
            </div>
            <div style={{ height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
              <div style={{ width: `${item.pct}%`, height: "100%", background: item.color, borderRadius: 2 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}