import mongoose from "mongoose";
import dotenv from "dotenv";

import connectDB from "../config/db.js";

import Student from "../models/Student.js";
import Course from "../models/Course.js";
import StudySession from "../models/StudySession.js";

dotenv.config();

connectDB();

const seedData = async () => {
  try {

    await Student.deleteMany();
    await Course.deleteMany();
    await StudySession.deleteMany();

    const students = await Student.insertMany([
      {
        name: "John Doe",
        email: "john@example.com",
        studyLevel: "Undergraduate"
      },

      {
        name: "Sarah Smith",
        email: "sarah@example.com",
        studyLevel: "Masters"
      }
    ]);

    const courses = await Course.insertMany([
      {
        title: "Backend Development",
        code: "DA219B",
        difficulty: 4
      },

      {
        title: "Database Systems",
        code: "DB202",
        difficulty: 3
      }
    ]);

    await StudySession.insertMany([
      {
        topic: "MongoDB Relationships",
        duration: 120,
        productivityScore: 8,
        studentId: students[0]._id,
        courseId: courses[0]._id
      },

      {
        topic: "Aggregation Pipelines",
        duration: 90,
        productivityScore: 9,
        studentId: students[1]._id,
        courseId: courses[1]._id
      }
    ]);

    console.log("Seed data inserted");

    process.exit();

  } catch (error) {

    console.error(error);

    process.exit(1);
  }
};

seedData();