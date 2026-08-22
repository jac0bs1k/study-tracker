import express from "express";

import {
  getStudySessions,
  createStudySession,
  updateStudySession,
  deleteStudySession,
  getStudySessionsByStudent,
  getStudySessionsByCourse,
  getStudySessionStats
} from "../controllers/studySessionController.js";

const router = express.Router();

router.get("/stats", getStudySessionStats);

router.get("/student/:studentId", getStudySessionsByStudent);

router.get("/course/:courseId", getStudySessionsByCourse);

router.get("/", getStudySessions);

router.post("/", createStudySession);

router.put("/:id", updateStudySession);

router.delete("/:id", deleteStudySession);

export default router;