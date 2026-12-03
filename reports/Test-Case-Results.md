
# Student Management System
## Test Case Results

**Task Code:** AI-V1-D06-94C9  
**Date:** 03 December 2026

| ID | Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC01 | Password hashing | Password hashed | Passed | PASS |
| TC02 | Correct password | Verification successful | Passed | PASS |
| TC03 | Incorrect password | Rejected | Passed | PASS |
| TC04 | JWT generation | Token generated | Passed | PASS |
| TC05 | Valid JWT | Token verified | Passed | PASS |
| TC06 | Invalid JWT | Token rejected | Passed | PASS |
| TC07 | Valid student | Validation successful | Passed | PASS |
| TC08 | Missing name | Validation error | Passed | PASS |
| TC09 | Missing email | Validation error | Passed | PASS |
| TC10 | Age below 1 | Validation error | Passed | PASS |
| TC11 | Age above 100 | Validation error | Passed | PASS |
| TC12 | Missing course | Validation error | Passed | PASS |
| TC13 | Missing department | Validation error | Passed | PASS |
| TC14 | Uppercase email | Converted to lowercase | Passed | PASS |

## Final Test Summary

- Total test cases: 14
- Passed: 14
- Failed: 0
- Skipped: 0
- Pass percentage: 100%

## Conclusion

All 14 automated test cases executed successfully using Node.js built-in test runner.
