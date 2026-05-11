
function makeUserValidator(username="AVDHOOT", minPasswordLength = 8, minAge = 18)
{
    if((username.length > 3 && username.length <= 20 ) && minPasswordLength.length >= 8  && minAge >= 18)
    {
            return "✅ Valid";
    }
    else if(username.length < 3)
    {
            return "❌ Username has less character";


    }
    else if(username.length > 20)
    {
            return "❌ Username has very large character";

            
    }
    else if(minPasswordLength.length <= 8)
    {
        return "❌ Password is too Short";
    }
    else if(minAge <= 18)
    {
        return "❌ Age is too less";
    }

}

const standardValidator = makeUserValidator();
const  strictValidator   = makeUserValidator(12, 21); 

console.log(standardValidator("testuser", "Test@123", 25));  // ✅ Valid
console.log(standardValidator("", "Test@123", 25)); 

// Test strict (password "Test@123" is only 8 chars — fails strict)
console.log(strictValidator("testuser", "Test@123", 25));    // ❌ Password too short
console.log(strictValidator("testuser", "Test@123Secure!", 25)); // ✅ Valid