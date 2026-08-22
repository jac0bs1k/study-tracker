# Study Tracker

## Problem

I built Study Tracker to make it easier to keep track of students, courses, and study sessions in one place. It also lets me track study duration and productivity for each study session.

## Overview

Study Tracker is a fullstack application built with React, Express.js, and MongoDB.

The application has three main parts: Students, Courses, and Study Sessions.

For students, I can add, view, update, and delete student records.

For courses, I can add, view, update, and delete courses.

For study sessions, I can create sessions with a topic, duration, productivity score, student, and course. I can then edit or delete the sessions and search for them by topic.

The frontend is built with React and Vite. The backend uses Express.js and Mongoose to communicate with MongoDB Atlas.

## Technologies

- React
- Vite
- Express.js
- Node.js
- MongoDB Atlas
- Mongoose
- Tailwind CSS
- Axios

## Project Structure

The project is divided into a frontend and a backend.

```text
study-tracker/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── package.json
└── README.md

## How to Run

First clone the repository:
git clone https://github.com/jac0bs1k/study-tracker.git
cd study-tracker

Install the backend dependencies:
cd backend
npm install

Install the frontend dependencies:
cd ../frontend
npm install

Then go back to the main project folder:
cd ..


## Environment Variables

Create a .env file inside the backend folder.

Add:
MONGO_URI=your_mongodb_connection_string
PORT=5000

The MongoDB connection string should not be committed to GitHub.


## Running the Application

From the main project folder, run:
npm run dev

This starts both the backend and frontend.

The frontend runs on: http://localhost:5173

The backend runs on: http://localhost:5000


## Features

### Students

- Add students
- View students
- Update students
- Delete students

### Courses

- Add courses
- View courses
- Update courses
- Delete courses

### Study Sessions

- Add study sessions
- View study sessions
- Update study sessions
- Delete study sessions
- Search study sessions by topic
- Track study duration
- Track productivity
- Connect a study session to a student and course


## API Routes

### Students

- GET    /api/students
- POST   /api/students
- PUT    /api/students/:id
- DELETE /api/students/:id

### Courses

- GET    /api/courses
- POST   /api/courses
- PUT    /api/courses/:id
- DELETE /api/courses/:id

### Study Sessions

- GET    /api/study-sessions
- POST   /api/study-sessions
- PUT    /api/study-sessions/:id
- DELETE /api/study-sessions/:id


## Backend Structure

I used the Router → Controller → Model structure for the backend.

The routes handle the API endpoints and send the requests to the controllers.

The controllers contain the logic for creating, reading, updating, and deleting data.

The Mongoose models define how the data is stored in MongoDB.


## Database

The application uses MongoDB Atlas.

There are three main collections:

- Students
- Courses
- Study Sessions

Study Sessions have relationships with Students and Courses through MongoDB ObjectIds.


## Validation

The backend uses Mongoose validation to check the data before it is saved or updated.

POST and PUT requests are validated on the backend rather than relying only on the frontend.


## Git

I used Git throughout the development of the project. The commits show the different parts of the application being added and improved over time.