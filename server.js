import express from "express";
import cors from "cors";
import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_FILE = join(__dirname, "data", "products.json");
const app = express();

app.use(cors());
app.use(express.json());

function readProducts() {
  return JSON.parse(readFileSync(DATA_FILE, "utf-8"));
}

app.get("/api/products", (_req, res) => {
  res.json(readProducts());
});

app.post("/api/products", (req, res) => {
  const products = req.body;
  if (!Array.isArray(products)) return res.status(400).json({ error: "Array attendu" });
  writeFileSync(DATA_FILE, JSON.stringify(products, null, 2), "utf-8");
  res.json({ ok: true, count: products.length });
});

const PORT = Number(process.env.PORT) || 3002;

app.listen(PORT, () => console.log(`API → http://localhost:${PORT}`));
