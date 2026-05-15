import BarChart from "./BarChart";
import LineChart from "./LineChart";
import PieChart from "./PieChart";
import KPI from "./KPI";


export default function Dashboard() {

  return (
    <div
      style={{
        padding: "20px",
        background: "#f4f4f4",
        minHeight: "100vh",
        
      }}
      
    >
      <h1>Dashboard BigQuery</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <KPI titulo="Ventas" valor="$12.500" />
        <KPI titulo="Clientes" valor="320" />
        <KPI titulo="Productos" valor="85" />
      </div>
      <div style={{ marginTop: 30 }}>
      <MapaColombia data={data} />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
        }}
      >
        <BarChart />
        <LineChart />
        <PieChart />
      </div>
    </div>
  );
}