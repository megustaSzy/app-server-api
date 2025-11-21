import "dotenv/config"; // otomatis load .env
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// Test env
console.log("Loaded PORT:", process.env.PORT);

import userRoutes from "./routes/userRoutes.js";


app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API running with ESM + dotenv + Vercel",
    port: process.env.PORT
  });
});

app.use("/api/users", userRoutes);

export default app;
