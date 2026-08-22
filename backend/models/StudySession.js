import mongoose from "mongoose";

const studySessionSchema = new mongoose.Schema({
  topic: {
    type: String,
    required: true
  },

  duration: {
    type: Number,
    required: true,
    min: 1
  },

  productivityScore: {
  type: Number,
  required: true,
  min: 1,
  max: 10
  },

  date: {
    type: Date,
    default: Date.now
  },

  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },

  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true
  }
});

export default mongoose.model("StudySession", studySessionSchema);