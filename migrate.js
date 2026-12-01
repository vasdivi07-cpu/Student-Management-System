const mongoose = require("mongoose");
const connectDB = require("./config/db");
const createStudentsMigration = require("./migrations/001_create_students");

const runMigration = async () => {
    try {
        await connectDB();

        await createStudentsMigration();

        console.log("Database migration completed successfully!");
    } catch (error) {
        console.error("Migration error:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

runMigration();