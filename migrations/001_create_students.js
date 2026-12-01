const mongoose = require("mongoose");
const Student = require("../models/Student");

const createStudentsMigration = async () => {
    try {
        const collections = await mongoose.connection.db
            .listCollections({ name: "students" })
            .toArray();

        if (collections.length === 0) {
            await mongoose.connection.db.createCollection("students");
            console.log("Students collection created.");
        } else {
            console.log("Students collection already exists.");
        }

        await Student.createIndexes();

        console.log("Student indexes created successfully.");
    } catch (error) {
        console.error("Migration failed:", error.message);
        throw error;
    }
};

module.exports = createStudentsMigration;