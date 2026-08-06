const express = require("express");
const router = express.Router();

const {
    createStudent,
    getStudents,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

// CREATE STUDENT
router.post("/students", createStudent);

// GET ALL STUDENTS
router.get("/students", getStudents);
router.put("/students/:id", updateStudent);
router.delete("/students/:id", deleteStudent);

module.exports = router;