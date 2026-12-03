
const test = require("node:test");
const assert = require("node:assert");
const {
  hashPassword,
  comparePassword
} = require("../auth/passwordUtils");

const {
  generateToken,
  verifyToken
} = require("../auth/jwtUtils");

// Test 1: Password should be hashed
test("Password should be hashed successfully", async () => {
  const password = "Dhivya@123";
  const hashedPassword = await hashPassword(password);

  assert.notStrictEqual(hashedPassword, password);
  assert.ok(hashedPassword.length > 0);
});

// Test 2: Correct password should match
test("Correct password should be verified", async () => {
  const password = "Dhivya@123";
  const hashedPassword = await hashPassword(password);

  const result = await comparePassword(password, hashedPassword);

  assert.strictEqual(result, true);
});

// Test 3: Incorrect password should not match
test("Incorrect password should be rejected", async () => {
  const hashedPassword = await hashPassword("Dhivya@123");

  const result = await comparePassword(
    "WrongPassword",
    hashedPassword
  );

  assert.strictEqual(result, false);
});

// Test 4: JWT token should be generated
test("JWT token should be generated successfully", () => {
  process.env.JWT_SECRET = "day6_test_secret_123";

  const user = {
    _id: "123456789",
    email: "dhivya@gmail.com",
    role: "Student"
  };

  const token = generateToken(user);

  assert.ok(token);
  assert.strictEqual(typeof token, "string");
});

// Test 5: Valid JWT token should be verified
test("Valid JWT token should be verified", () => {
  process.env.JWT_SECRET = "day6_test_secret_123";

  const user = {
    _id: "123456789",
    email: "dhivya@gmail.com",
    role: "Student"
  };

  const token = generateToken(user);
  const decoded = verifyToken(token);

  assert.strictEqual(decoded.email, user.email);
  assert.strictEqual(decoded.role, user.role);
});

// Test 6: Invalid JWT token should be rejected
test("Invalid JWT token should be rejected", () => {
  process.env.JWT_SECRET = "day6_test_secret_123";

  assert.throws(() => {
    verifyToken("invalid.token.value");
  });
});
