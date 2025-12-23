import express from "express";
import cors from "cors";
import authRoutes from "./api/routes/auth.routes.js";
import noteRoutes from "./api/routes/note.routes.js";

const app = express();

app.use(cors());
// Middleware to parse JSON
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/notes", noteRoutes);

export default app;
