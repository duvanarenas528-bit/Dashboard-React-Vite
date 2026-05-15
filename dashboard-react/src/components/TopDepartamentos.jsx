export default function TopDepartamentos({ data = [] }) {
  const map = {};
  data.forEach((d) => {
    const dep = d.departamento;
    if (!map[dep]) map[dep] = 0;
    map[dep] += Number(d.cobertura_neta) || 0;
  });

  const sorted = Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  const max = sorted[0]?.[1] || 1;

  const barColors = [
    "#6366f1", "#818cf8", "#a5b4fc",
    "#c7d2fe", "#e0e7ff", "#c7d2fe",
    "#a5b4fc", "#818cf8",
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {sorted.map(([dept, val], i) => (
        <div key={dept}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ fontSize: 12, color: "#94a3b8", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{
                fontSize: 10,
                fontWeight: 700,
                color: barColors[i],
                minWidth: 16,
                textAlign: "right",
              }}>
                {i + 1}
              </span>
              {dept}
            </span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#f1f5f9" }}>
              {val.toFixed(0)}
            </span>
          </div>
          <div style={{ height: 5, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
            <div
              style={{
                width: `${(val / max) * 100}%`,
                height: "100%",
                background: barColors[i],
                borderRadius: 3,
                transition: "width 0.6s ease",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}