const StudentEntity = require("./StudentEntity");
const assert = require("assert");

const validStudent = {
    name: "Dhivya",
    email: "dhivya@gmail.com",
    age: 21,
    course: "Artificial Intelligence",
    department: "Information Technology"
};

// Test 1: Valid student
const student = new StudentEntity(validStudent);
assert.strictEqual(student.name, "Dhivya");
console.log("PASS: Valid student created");

// Test 2: Invalid email
assert.throws(
    () => new StudentEntity({ ...validStudent, email: "invalid-email" }),
    /Valid email is required/
);
console.log("PASS: Invalid email rejected");

// Test 3: Missing name
assert.throws(
    () => new StudentEntity({ ...validStudent, name: "" }),
    /Student name is required/
);
console.log("PASS: Missing name rejected");

// Test 4: Invalid age
assert.throws(
    () => new StudentEntity({ ...validStudent, age: 150 }),
    /Age must be between 1 and 100/
);
console.log("PASS: Invalid age rejected");

// Test 5: Missing course
assert.throws(
    () => new StudentEntity({ ...validStudent, course: "" }),
    /Course is required/
);
console.log("PASS: Missing course rejected");
// Test 6: Age zero
assert.throws(
    () => new StudentEntity({ ...validStudent, age: 0 }),
    /Age must be between 1 and 100/
);
console.log("PASS: Age zero rejected");

// Test 7: Missing department
assert.throws(
    () => new StudentEntity({ ...validStudent, department: "" }),
    /Department is required/
);
console.log("PASS: Missing department rejected");