import express from "express";
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.static(path.join(__dirname, "public")));

let botProcess = null;

app.get("/start", (req, res) => {
  if (botProcess) return res.send("🚫 Bot déjà lancé !");
  botProcess = spawn("node", ["./bot/index.js"], { stdio: "inherit" });
  res.send("✅ Bot SOLARS-MD démarré !");
});

app.get("/stop", (req, res) => {
  if (!botProcess) return res.send("⚠️ Aucun bot en cours !");
  botProcess.kill();
  botProcess = null;
  res.send("🛑 Bot arrêté !");
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🌍 SOLARS PANEL actif sur le port ${PORT}`));
