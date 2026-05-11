

function returnString()
{
    return "Welcome to Java Script";


}

console.log(returnString());

function returnNumber(num)
{
return num * num;

}

console.log("Square of Number"+ returnNumber(10));


///************************ */

function numCheck(number)
{
    if(number % 2 === 0 )
    {
        return "Number is event";

    }
    else
    {
         return "Number is Odd";
    }


}

console.log("Number is odd/event check ", numCheck(22));

// **********************************

function login(name , pwd)
{
console.log(`Login with the username ${name} and ${pwd}`);

}
login("AVL", "123");

//************** Verify Email ID */
function createUser(user, email = "Demo@gmail.com", age = 10)
{
    return {
        user : user,
        email : email,
        age : age
    }
}

console.log(createUser("Sumit", "aavdhootk19@gmail.com", 66));

console.log("Default Email"+ createUser("Anand").email);

let undefinedObj = createUser("AK");
console.log(undefinedObj);