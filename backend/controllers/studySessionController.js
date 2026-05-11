import StudySession from "../models/StudySession.js";

export const getStudySessions = async (req, res) => {
  try {
    const sessions = await StudySession.find()
      .populate("studentId")
      .populate("courseId");

    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createStudySession = async (req, res) => {
  try {
    const session = await StudySession.create(req.body);
    res.status(201).json(session);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};