
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());
app.use(express.json({ limit: "15mb" }));

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "AutoTech Vision",
    version: "5.6.0",
    status: "online"
  });
});

app.post("/api/ai/chat", (req, res) => {
  res.status(501).json({
    ok: false,
    message: "IA ainda não conectada."
  });
});

app.post("/api/ai/vision", (req, res) => {
  res.status(501).json({
    ok: false,
    message: "Visão IA ainda não conectada."
  });
});

app.post("/api/ai/diagnosis", (req, res) => {
  res.status(501).json({
    ok: false,
    message: "Diagnóstico IA ainda não conectado."
  });
});

app.post("/api/ai/learning", (req, res) => {
  res.status(501).json({
    ok: false,
    message: "Aprendizagem IA ainda não conectada."
  });
});

const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));

app.get("/", (req, res) => {
  const indexFile = path.join(publicDir, "index.html");

  if (fs.existsSync(indexFile)) {
    return res.sendFile(indexFile);
  }

  res.send(`
    <html>
      <head><meta name="viewport" content="width=device-width,initial-scale=1"></head>
      <body style="font-family:Arial;background:#111;color:white;padding:30px">
        <h1>AutoTech Vision Backend</h1>
        <p>Servidor online. Aplicativo frontend ainda não instalado.</p>
        <p>API: <a href="/api/health" style="color:#65aaff">Verificar conexão</a></p>
      </body>
    </html>
  `);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("AutoTech Vision online na porta " + PORT);
});
