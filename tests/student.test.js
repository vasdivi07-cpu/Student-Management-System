
const test = require("node:test");
const assert = require("node:assert");
const Student = require("../models/Student");

// Test 1: Valid student data
test("Valid student data should pass validation", async () => {
  const student = new Student({
    name: "Dhivya",
    email: "dhivya@gmail.com",
    age: 21,
    course: "B.Tech IT",
    department: "Information Technology"
  });

  await assert.doesNotReject(student.validate());
});

// Test 2: Missing student name
test("Missing student name should fail validation", async () => {
  const student = new Student({
    email: "test@gmail.com",
    age: 21,
    course: "B.Tech IT",
    department: "IT"
  });

  await assert.rejects(student.validate(), error => {
    return Boolean(error.errors.name);
  });
});

// Test 3: Missing email
test("Missing email should fail validation", async () => {
  const student = new Student({
    name: "Dhivya",
    age: 21,
    course: "B.Tech IT",
    department: "IT"
  });

  await assert.rejects(student.validate(), error => {
    return Boolean(error.errors.email);
  });
});

// Test 4: Age below minimum
test("Age below 1 should fail validation", async () => {
  const student = new Student({
    name: "Dhivya",
    email: "test@gmail.com",
    age: 0,
    course: "B.Tech IT",
    department: "IT"
  });

  await assert.rejects(student.validate(), error => {
    return Boolean(error.errors.age);
  });
});

// Test 5: Age above maximum
test("Age above 100 should fail validation", async () => {
  const student = new Student({
    name: "Dhivya",
    email: "test@gmail.com",
    age: 101,
    course: "B.Tech IT",
    department: "IT"
  });

  await assert.rejects(student.validate(), error => {
    return Boolean(error.errors.age);
  });
});

// Test 6: Missing course
test("Missing course should fail validation", async () => {
  const student = new Student({
    name: "Dhivya",
    email: "test@gmail.com",
    age: 21,
    department: "IT"
  });

  await assert.rejects(student.validate(), error => {
    return Boolean(error.errors.course);
  });
});

// Test 7: Missing department
test("Missing department should fail validation", async () => {
  const student = new Student({
    name: "Dhivya",
    email: "test@gmail.com",
    age: 21,
    course: "B.Tech IT"
  });

  await assert.rejects(student.validate(), error => {
    return Boolean(error.errors.department);
  });
});

// Test 8: Email should be converted to lowercase
test("Email should be converted to lowercase", () => {
  const student = new Student({
    name: "Dhivya",
    email: "DHIVYA@GMAIL.COM",
    age: 21,
    course: "B.Tech IT",
    department: "IT"
  });

  assert.strictEqual(student.email, "dhivya@gmail.com");
});
