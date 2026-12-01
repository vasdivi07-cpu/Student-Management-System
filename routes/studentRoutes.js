const express = require("express");
const router = express.Router();

const studentRepository = require("../repositories/studentRepository");

// CREATE
router.post("/", async (req, res) => {
    try {
        const student = await studentRepository.createStudent(req.body);

        res.status(201).json({
            message: "Student added successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// READ ALL
router.get("/", async (req, res) => {
    try {
        const students = await studentRepository.getAllStudents();

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// READ BY ID
router.get("/:id", async (req, res) => {
    try {
        const student = await studentRepository.getStudentById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({
            message: "Invalid student ID"
        });
    }
});

// UPDATE
router.put("/:id", async (req, res) => {
    try {
        const student = await studentRepository.updateStudent(
            req.params.id,
            req.body
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const student = await studentRepository.deleteStudent(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid student ID"
        });
    }
});

module.exports = router;