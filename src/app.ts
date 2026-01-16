
import express from "express";
import cors from "cors";
import healthRouter from "./routes/health";

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.use("/health", healthRouter);

export default app;
