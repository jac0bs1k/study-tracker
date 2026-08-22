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
      },
      {
        name: "Michael Brown",
        email: "michael@example.com",
        studyLevel: "Undergraduate"
      },
      {
        name: "Emma Wilson",
        email: "emma@example.com",
        studyLevel: "Masters"
      },
      {
        name: "David Johnson",
        email: "david@example.com",
        studyLevel: "Undergraduate"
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
      },
      {
        title: "Frontend Development",
        code: "DA218B",
        difficulty: 3
      },
      {
        title: "Data Communication",
        code: "DA270D",
        difficulty: 4
      },
      {
        title: "Operating Systems",
        code: "DA216B",
        difficulty: 5
      }
    ]);

    await StudySession.insertMany([
      {
        topic: "Node.js and Express",
        duration: 90,
        productivityScore: 8,
        studentId: students[0]._id,
        courseId: courses[0]._id
      },
      {
        topic: "MongoDB Relationships",
        duration: 120,
        productivityScore: 9,
        studentId: students[1]._id,
        courseId: courses[1]._id
      },
      {
        topic: "React Components",
        duration: 60,
        productivityScore: 7,
        studentId: students[2]._id,
        courseId: courses[2]._id
      },
      {
        topic: "TCP and UDP",
        duration: 75,
        productivityScore: 8,
        studentId: students[3]._id,
        courseId: courses[3]._id
      },
      {
        topic: "Process Scheduling",
        duration: 90,
        productivityScore: 6,
        studentId: students[4]._id,
        courseId: courses[4]._id
      }
    ]);

    console.log("Seed data inserted successfully");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();