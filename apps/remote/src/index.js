import express from "express";
import cors from "cors";
import getRemoteData from "./dataService.js";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import fs from "node:fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// Serve static files from dist directory for Module Federation
app.use(express.static("dist"));

// Local route
app.get("/", (req, res) => {
  res.json({
    message: "Remote App Running",
    service: "remote",
    port: PORT,
  });
});

// Expose data service via REST API
app.get("/data", async (req, res) => {
  try {
    const data = await getRemoteData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// app.get("/mf-manifest.json", async (req, res) => {
//   fs.readFile(
//     join(__dirname, "..", "dist", "mf-manifest.json"),
//     "utf8",
//     (err, data) => {
//       if (err) {
//         res.status(500).json({ error: err.message });
//       } else {
//         res.json(JSON.parse(data));
//       }
//     }
//   );
// });

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Remote app running on port ${PORT}`);
});
