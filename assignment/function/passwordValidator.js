
function hasMinLength(password)
{ 
   return password.length >= 8 ? "✓ Passed check 1" : "✗ Failed check 1";
}

function hasSpecialChar(password)
{
    if( password.includes("@") || password.includes('!') || password.includes("#"))
    {
        return "✓ Passed check 2" ;
    }
    else{
        return "✗ Failed check 2";
    }
}

const hasUpperCase = (str) => /[A-Z]/.test(str);

let passwordValidators = [hasMinLength, hasSpecialChar, hasUpperCase];

function validatePassword(password)
{
    for(let i = 0 ; i < passwordValidators.length ; i++)
    {
        console.log(passwordValidators[i](password)); 
    }
}

validatePassword("424ff");
validatePassword("Abcd");
validatePassword("ABCDSSSS293492387@@");