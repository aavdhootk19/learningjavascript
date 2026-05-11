
// Exercise 1: Default Parameters - Test Runner


function configureTest(testName, browser = 'Chrome', timeout= 30000, environment = 'staging')
{
console.log("************************************");
console.log("Test: ", testName);
console.log("Browser: ", browser);
console.log("Timeout : ", timeout);
console.log("Environment : ", environment);
console.log("************************************");
}

configureTest("performLoginTest");
configureTest("performLoginTest", "Firefox");
configureTest("performLoginTest", "Safari", 60000);
configureTest("performLoginTest", "Safari", 30000, "production");

// Pass empty string to the function
configureTest("Function call with Empty string: ", "", "", 30000, "");

// Pass explicit undefined values
configureTest("Function call with Undefined Values: ", undefined, undefined, 30000, undefined);

// Exercise 2: Guard Clauses - Form Validator
function validateFormGuard(username, password, age)
{

    if(username !== "" && password.length >= 8 && age >= 18)
    {
        return "✅ Form is valid";


    }
        else if(password.length <=8)
    {
         return "❌ Password must be at least 8 characters";

    }
    

    else if(age <= 18)
    {
        return "❌ Must be 18 or older";
    }

 

}


console.log(validateFormGuard("", "Test@123", 25)) ;
console.log(validateFormGuard("john", "abc", 25));
console.log(validateFormGuard("john", "Test@123", 16));
console.log(validateFormGuard("john", "Test@123", 25));


// Exercise 3: Function Expressions - Password Validators
function makeUrlBuilder(enviroment , path)
{
    if(enviroment == "staging")
    {
        return "https://staging.example.com" + path;
    }
    else if(enviroment == "production")
    {
        return "https://example.com" + path;
    }
    else{
        return "Invalid Enviroment";
    }


}
console.log(makeUrlBuilder("staging", "/login"));
console.log(makeUrlBuilder("staging", "/dashboard"));


console.log(makeUrlBuilder("production", "/login"));
console.log(makeUrlBuilder("production", "/dashboard"));


//********************************************* */
