const Student = require("../models/Student");

// CREATE
const createStudent = async (data) => {
    return await Student.create(data);
};

// READ ALL
const getAllStudents = async () => {
    return await Student.find();
};

// READ BY ID
const getStudentById = async (id) => {
    return await Student.findById(id);
};

// UPDATE
const updateStudent = async (id, data) => {
    return await Student.findByIdAndUpdate(
        id,
        data,
        { new: true, runValidators: true }
    );
};

// DELETE
const deleteStudent = async (id) => {
    return await Student.findByIdAndDelete(id);
};

module.exports = {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};