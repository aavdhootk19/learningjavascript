let totalTests = 10;
let passedTests = 7;
let failedTests = 3;

let passPercentage = (passedTests / totalTests) * 100;
let testSuiteName = "Metrics Dashboard";
let allTestsPassed = false;

console.log("Test Suite: " + testSuiteName);
console.log("Total Tests: " + totalTests);
console.log("Passed Tests: " + passedTests);
console.log("Failed Tests: " + failedTests);
console.log("Pass Percentage: " + passPercentage.toFixed(2) + "%");
console.log("All Tests Passed: " + allTestsPassed);
