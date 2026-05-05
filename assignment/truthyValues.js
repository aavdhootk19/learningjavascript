
/*
Non-zero numbers: 42, -1, 3.14
Non-empty strings: "hello", "0", " "
Objects and arrays: {}, []
Functions: function() {}
Dates: new Date()
Symbols: Symbol()
BigInt values other than 0n: 10n
*/

let n = 10;
if(n) {
    console.log("✅ n is truthy");
}


let str = "hello";
if(str) {
    console.log("✅ str is truthy");
}

let array = [1,2,5,4];
if(array)
{
    console.log("✅ array is a truthy value");
}

function show()
{
    console.log("✅ This is show function");
}

if(show())
{
    console.log("✅  Function is a truthy value");
}

let  date1 = new Date;

if(date1)
{
    console.log("✅  Date is truthy");
}

let big = BigInt("999999999999999");

if(big)
{
    console.log("✅  Big is truthy value");
}

const mySymbol = Symbol();
if(mySymbol)
{
    console.log("✅  mySymbol is the truthy value");
}