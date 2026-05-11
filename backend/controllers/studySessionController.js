import StudySession from "../models/StudySession.js";

export const getStudySessions = async (req, res) => {
  try {
    const studySessions = await StudySession.find()
      .populate("studentId")
      .populate("courseId");

    res.status(200).json(studySessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createStudySession = async (req, res) => {
  try {
    const studySession = await StudySession.create(req.body);

    res.status(201).json(studySession);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateStudySession = async (req, res) => {
  try {
    const updatedStudySession = await StudySession.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedStudySession);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteStudySession = async (req, res) => {
  try {
    await StudySession.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Study session deleted"
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};