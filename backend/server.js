import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import studySessionRoutes from "./routes/studySessionRoutes.js";

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Study Tracker API Running" });
});

const PORT = process.env.PORT || 5000;

app.use("/api/students", studentRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/study-sessions", studySessionRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});