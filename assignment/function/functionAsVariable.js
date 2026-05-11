"use strict"

let data = function(a,b)
{
    console.log("Sum is ", a+b);
    return a*b;
};

console.log(data(10,20));

//***************** */

const sum = function(a,b) {   

    console.log("Sum function ", a+b);
    return a+b;
};

const subtraction = function(a,b)
{
     console.log("Substration function ", a-b);
    return a-b;
};

let arrayObj = [sum, subtraction];
arrayObj[0](10,20); // Function call
arrayObj[1](10,20);// Function call