import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  code: {
    type: String,
    required: true
  },

  difficulty: {
    type: Number,
    min: 1,
    max: 5
  }
});

export default mongoose.model("Course", courseSchema);