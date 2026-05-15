export default function KPI({ titulo, valor }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <h3>{titulo}</h3>
      <h1>{valor}</h1>
    </div>
  );
}