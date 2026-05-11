import express from "express";

import {
  getStudySessions,
  createStudySession
} from "../controllers/studySessionController.js";

const router = express.Router();

router.get("/", getStudySessions);

router.post("/", createStudySession);

export default router;