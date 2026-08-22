import StudySession from "../models/StudySession.js";
import mongoose from "mongoose";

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
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedStudySession) {
      return res.status(404).json({
        message: "Study session not found"
      });
    }

    res.status(200).json(updatedStudySession);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteStudySession = async (req, res) => {
  try {
    const deletedStudySession = await StudySession.findByIdAndDelete(
      req.params.id
    );

    if (!deletedStudySession) {
      return res.status(404).json({
        message: "Study session not found"
      });
    }

    res.status(200).json({
      message: "Study session deleted"
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getStudySessionsByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({
        message: "Invalid student ID"
      });
    }

    const studySessions = await StudySession.find({
      studentId
    })
      .populate("studentId")
      .populate("courseId");

    res.status(200).json(studySessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStudySessionsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({
        message: "Invalid course ID"
      });
    }

    const studySessions = await StudySession.find({
      courseId
    })
      .populate("studentId")
      .populate("courseId");

    res.status(200).json(studySessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStudySessionStats = async (req, res) => {
  try {
    const stats = await StudySession.aggregate([
      {
        $group: {
          _id: null,
          totalSessions: { $sum: 1 },
          totalMinutes: { $sum: "$duration" },
          averageProductivity: {
            $avg: "$productivityScore"
          }
        }
      }
    ]);

    if (stats.length === 0) {
      return res.status(200).json({
        totalSessions: 0,
        totalMinutes: 0,
        averageProductivity: 0
      });
    }

    res.status(200).json({
      totalSessions: stats[0].totalSessions,
      totalMinutes: stats[0].totalMinutes,
      averageProductivity: Number(
        stats[0].averageProductivity.toFixed(2)
      )
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};