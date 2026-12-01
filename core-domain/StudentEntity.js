class StudentEntity {
    constructor({ name, email, age, course, department }) {
        if (!name || name.trim() === "") {
            throw new Error("Student name is required");
        }

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            throw new Error("Valid email is required");
        }

        if (!Number.isInteger(age) || age < 1 || age > 100) {
            throw new Error("Age must be between 1 and 100");
        }

        if (!course || course.trim() === "") {
            throw new Error("Course is required");
        }

        if (!department || department.trim() === "") {
            throw new Error("Department is required");
        }

        this.name = name.trim();
        this.email = email.trim().toLowerCase();
        this.age = age;
        this.course = course.trim();
        this.department = department.trim();
    }
}

module.exports = StudentEntity;