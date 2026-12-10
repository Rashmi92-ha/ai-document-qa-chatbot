import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import healthRoute from "./routes/health.route.js";
import uploadRoute from "./routes/upload.route.js";
import searchRouter from "./routes/search.route.js";
import chatRouter from "./routes/chat.route.js";

const app = express();

// Middleware
app.use(cors({ origin: env.clientUrl }));
app.use(express.json());

// Routes
app.use("/api/health", healthRoute);
app.use("/api/upload", uploadRoute);
app.use("/api/search", searchRouter);
app.use("/api/chat", chatRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Central error handler (must have 4 params)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});

app.listen(env.port, () => {
  console.log(`Server running on http://localhost:${env.port}`);
});
