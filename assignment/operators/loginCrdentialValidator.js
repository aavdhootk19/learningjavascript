

// A user can login with EITHER (username AND password) OR email.
let username = "testuser";
let passsword = "Test@123";
let email = "";

if((username == "" && passsword == "Test@123") || email == "") {
    console.log("✅ Sufficient login credentials");
}   
else {  
    console.log("❌ Insufficient login credentials");
}

// Exercise 3: Test Status Validator
let status = "PASSED";
let errorCount = 0;

if((status == "PASSED" || status =="SKIPPED" ) && errorCount == 0) {
    console.log("✅ Test completed successfully");
} else {
    console.log("❌ Test has issues");
}


// Exercise 4: Response Time Validator
// Performance test - response time must be less than 3 seconds.
let responseTime = 3.001;
if(responseTime < 3) {
    console.log(`✅ Performance test PASSED (response time: ${responseTime} seconds)`);
} else {
    console.log(`❌ Performance test FAILED (response time: ${responseTime} seconds, threshold: 3 seconds)`);
}


// Create a function that validates all of these conditions:

function validateLoginCredentials(username, password, email, age) {
   
    if((username !== "" && username.length >= 3  && username.length <=20))
    {
        console.log("✅ Valid username");
    }
    if(password !== "" && password.length >= 8)
    {
        console.log("✅ Valid password");
    }
    if(email !== ""  && email.includes("@") && email.includes("."))
    {
        console.log("✅ Valid email");
    }
    if(age >= 18 && age <= 120)
    {
        console.log("✅ Valid age");
    }   
    else {
        console.log("❌ Invalid login credentials");
    }

}


validateLoginCredentials("ab", "Test@123", "test@example.com", 25); 