
let testCase = {
name : "Login",
status : "PASS",
priority : "HIGH",
testData : "ABCD",
totalTests : 100,
passedTests : 90,
   
 report() {
    console.log("Generating report for: " + this.name);
    console.log("Passed: " + this.passedTests + "/" + this.totalTests);
  },

executeFucntion()
{
    console.log("******************* Executing Function **************************");
}

};

console.log("Is status propert exists in the Object ?" , "status" in testCase );
console.log("Is status propert exists in the Object ?" , "jira-ticket" in testCase );

//  Delete property 
console.log("Is property exists in the Object ", "testData" in testCase);
delete testCase.testData;
console.log("Is property exists in the Object ", "testData" in testCase);

testCase.executeFucntion();
testCase.report();