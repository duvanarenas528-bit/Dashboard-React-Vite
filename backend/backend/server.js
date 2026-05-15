const express = require("express");
const cors = require("cors");
const { BigQuery } = require("@google-cloud/bigquery");

const app = express();
app.use(cors());

const bigquery = new BigQuery({
  keyFilename: "dashboard-bigquery-496400-dd4a3daa226d.json",
  projectId: "dashboard-bigquery-496400",
});

app.get("/educacion", async (req, res) => {
  console.log("📥 Petición recibida:", req.query);

  try {
    const { anio } = req.query;

    let where = "WHERE 1=1";
    if (anio && anio !== "all") {
      where += ` AND \`AÑO\` = ${anio}`;
    }

    const query = `
      SELECT
        \`AÑO\`                     AS anio,
        \`DEPARTAMENTO\`            AS departamento,
        \`DESERCIÓN\`               AS desercion,
        \`APROBACIÓN\`              AS aprobacion,
        \`COBERTURA_NETA\`          AS cobertura_neta,
        \`REPITENCIA\`              AS repitencia,
        \`REPROBACIÓN\`             AS reprobacion,
        \`TASA_MATRICULACIÓN_5_16\` AS tasa_matriculacion
      FROM \`dashboard-bigquery-496400.dashboard_data.ventas\`
      ${where}
      LIMIT 500
    `;

    console.log("🔍 Ejecutando query...");

    const [rows] = await bigquery.query({
      query,
      location: "US",
      timeoutMs: 10000,
    });

    console.log(`✅ Filas recibidas: ${rows.length}`);
    if (rows.length > 0) {
      console.log("✅ Columnas:", Object.keys(rows[0]));
    }

    res.json(rows);

  } catch (error) {
    console.error("❌ ERROR:", error.message);
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log("🚀 Backend corriendo en http://localhost:3000");
});