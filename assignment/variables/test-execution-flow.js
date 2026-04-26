// Part 3: Test Flow Simulation

let testStatus = "IN PROGRESS";

let tester = "Amit";
let userEmail = "testuser@example.com";
const testName = "Login Functionality Test";
let step1 = "Opening browser";
let step2 = "Navigating to login page";
let step3 = "Entering credentials";
let step4 = "Clicking login button";
let step5 = "Verifying dashboard";



console.log("==========================================");
console.log("Test Execution Flow")
console.log("==========================================");
console.log();
console.log(testName);
console.log("Tester: " + tester);
console.log();

console.log("Step 1:"+ step1);
console.log("Status: " + testStatus);
console.log();


console.log("Step 2: "+ step2);
console.log("Status: " + testStatus);
console.log();

console.log("Step 3: "+ step3);
console.log("Email "+ userEmail);
console.log("Status: " + testStatus);

console.log();


console.log("Step 4: "+ step4);
console.log("Status: " + testStatus);
console.log();

testStatus = "COMPLETED";
console.log("Step 5: "+ step5);
console.log("Status: " + testStatus);
console.log();

console.log("==========================================");
console.log("Final Status: PASSED");
console.log("Test Duration: 2.5 seconds");
console.log("==========================================");

