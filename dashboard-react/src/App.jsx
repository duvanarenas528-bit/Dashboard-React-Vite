import { useEffect, useState } from "react";
import axios from "axios";

import MyBarChart from "./components/BarChart";
import MyLineChart from "./components/LineChart";
import MyPieChart from "./components/PieChart";
import TopDepartamentos from "./components/TopDepartamentos";
import RiskChart from "./components/RiskChart";

export default function App() {
  const [data, setData] = useState([]);
  const [anio, setAnio] = useState("all");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [anio]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/educacion", {
        params: { anio },
      });
      setData(res.data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const avg = (key) => {
    if (!data.length) return "0.00";
    return (
      data.reduce((acc, item) => acc + (Number(item[key]) || 0), 0) /
      data.length
    ).toFixed(2);
  };

  const kpis = [
    {
      label: "Registros",
      value: data.length,
      unit: "",
      icon: "📊",
      color: "#6366f1",
      bg: "rgba(99,102,241,0.12)",
      border: "rgba(99,102,241,0.3)",
    },
    {
      label: "Deserción",
      value: avg("desercion"),
      unit: "%",
      icon: "📉",
      color: "#f43f5e",
      bg: "rgba(244,63,94,0.10)",
      border: "rgba(244,63,94,0.28)",
    },
    {
      label: "Aprobación",
      value: avg("aprobacion"),
      unit: "%",
      icon: "🎓",
      color: "#10b981",
      bg: "rgba(16,185,129,0.10)",
      border: "rgba(16,185,129,0.28)",
    },
    {
      label: "Cobertura",
      value: avg("cobertura_neta"),
      unit: "%",
      icon: "🌍",
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.10)",
      border: "rgba(245,158,11,0.28)",
    },
  ];

  return (
    <div style={s.root}>
      <div style={s.bgBlob1} />
      <div style={s.bgBlob2} />

      <div style={s.inner}>
        {/* Header */}
        <header style={s.header}>
          <div>
            <h1 style={s.title}>
              Educación Colombia <span style={{ fontSize: 28 }}>🇨🇴</span>
            </h1>
            <p style={s.subtitle}>Panel de indicadores educativos nacionales</p>
          </div>
          <div style={s.headerRight}>
            {loading && <span style={s.loadingDot} />}
            <select
              style={s.select}
              value={anio}
              onChange={(e) => setAnio(e.target.value)}
            >
              <option value="all">Todos los años</option>
              <option value="2020">2020</option>
              <option value="2021">2021</option>
              <option value="2022">2022</option>
            </select>
          </div>
        </header>

        {/* KPIs */}
        <div style={s.kpiRow}>
          {kpis.map((k) => (
            <div
              key={k.label}
              style={{ ...s.kpiCard, background: k.bg, borderColor: k.border }}
            >
              <div style={s.kpiTop}>
                <span style={s.kpiIcon}>{k.icon}</span>
                <span style={{ ...s.kpiLabel, color: k.color }}>{k.label}</span>
              </div>
              <div style={s.kpiValue}>
                {k.value}
                <span style={s.kpiUnit}>{k.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Fila 1: 3 gráficas */}
        <div style={s.grid3}>
          <ChartCard title="Deserción por departamento" icon="📉">
            <MyBarChart data={data} />
          </ChartCard>
          <ChartCard title="Cobertura neta histórica" icon="📈">
            <MyLineChart data={data} />
          </ChartCard>
          <ChartCard title="Distribución" icon="🥧">
            <MyPieChart data={data} />
          </ChartCard>
        </div>

        {/* Fila 2: 2 gráficas */}
        <div style={s.grid2}>
          <ChartCard title="Top departamentos — cobertura" icon="🏆">
            <TopDepartamentos data={data} />
          </ChartCard>
          <ChartCard title="Riesgo educativo" icon="⚠️">
            <RiskChart data={data} />
          </ChartCard>
        </div>

        <footer style={s.footer}>
          Datos: Ministerio de Educación Nacional · {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}

function ChartCard({ title, icon, children }) {
  return (
    <div style={card.wrap}>
      <div style={card.header}>
        <span style={card.icon}>{icon}</span>
        <h3 style={card.title}>{title}</h3>
      </div>
      <div style={card.body}>{children}</div>
    </div>
  );
}

/* ─────────────── STYLES ─────────────── */

const FONT = "'DM Sans', 'Segoe UI', sans-serif";
const BG = "#0a0d14";
const SURFACE = "rgba(255,255,255,0.04)";
const BORDER = "rgba(255,255,255,0.08)";
const TEXT = "#e2e8f0";
const MUTED = "#64748b";

const s = {
  root: {
    minHeight: "100vh",
    background: BG,
    color: TEXT,
    fontFamily: FONT,
    position: "relative",
    overflow: "hidden",
  },
  bgBlob1: {
    position: "fixed",
    top: -180,
    left: -180,
    width: 480,
    height: 480,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  bgBlob2: {
    position: "fixed",
    bottom: -200,
    right: -150,
    width: 520,
    height: 520,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  inner: {
    position: "relative",
    zIndex: 1,
    maxWidth: 1400,
    margin: "0 auto",
    padding: "28px 24px 48px",
  },
  header: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 32,
    flexWrap: "wrap",
    gap: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 700,
    margin: 0,
    letterSpacing: "-0.5px",
    color: "#f1f5f9",
  },
  subtitle: {
    margin: "4px 0 0",
    fontSize: 13,
    color: MUTED,
    letterSpacing: "0.2px",
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  loadingDot: {
    display: "inline-block",
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#6366f1",
  },
  select: {
    padding: "8px 14px",
    borderRadius: 10,
    border: `1px solid ${BORDER}`,
    background: SURFACE,
    color: TEXT,
    fontSize: 13,
    cursor: "pointer",
    outline: "none",
  },
  kpiRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 14,
    marginBottom: 20,
  },
  kpiCard: {
    border: "1px solid",
    borderRadius: 14,
    padding: "18px 20px",
  },
  kpiTop: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  kpiIcon: { fontSize: 18 },
  kpiLabel: {
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: "0.5px",
    textTransform: "uppercase",
  },
  kpiValue: {
    fontSize: 30,
    fontWeight: 700,
    color: "#f1f5f9",
    lineHeight: 1,
    letterSpacing: "-0.5px",
  },
  kpiUnit: {
    fontSize: 16,
    fontWeight: 400,
    color: MUTED,
    marginLeft: 2,
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16,
    marginBottom: 16,
  },
  grid2: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 16,
    marginBottom: 16,
  },
  footer: {
    textAlign: "center",
    fontSize: 11,
    color: MUTED,
    marginTop: 24,
    letterSpacing: "0.3px",
  },
};

const card = {
  wrap: {
    background: SURFACE,
    border: `1px solid ${BORDER}`,
    borderRadius: 16,
    padding: "18px 20px",
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    borderBottom: `1px solid ${BORDER}`,
    paddingBottom: 12,
  },
  icon: { fontSize: 16 },
  title: {
    margin: 0,
    fontSize: 13,
    fontWeight: 600,
    color: "#94a3b8",
    letterSpacing: "0.2px",
    textTransform: "uppercase",
  },
  body: { flex: 1 },
};