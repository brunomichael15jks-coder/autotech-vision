
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());
app.use(express.json({ limit: "15mb" }));

// Health check: o aplicativo usa esta rota
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "AutoTech Vision",
    version: "5.6.0",
    status: "online"
  });
});

// Chat IA
app.post("/api/ai/chat", (req, res) => {
  res.status(501).json({
    ok: false,
    message: "Integração de IA ainda não configurada no servidor."
  });
});

// Análise de imagem
app.post("/api/ai/vision", (req, res) => {
  res.status(501).json({
    ok: false,
    message: "Serviço de visão IA ainda não configurado."
  });
});

// Diagnóstico
app.post("/api/ai/diagnosis", (req, res) => {
  res.status(501).json({
    ok: false,
    message: "Diagnóstico IA ainda não configurado."
  });
});

// Aprendizagem
app.post("/api/ai/learning", (req, res) => {
  res.status(501).json({
    ok: false,
    message: "Módulo de aprendizagem ainda não configurado."
  });
});

// Servir o aplicativo web se index.html existir
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AutoTech Vision iniciado na porta ${PORT}`);
});
