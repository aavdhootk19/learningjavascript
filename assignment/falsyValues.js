

/*
false
0 (and -0)
0n (BigInt zero)
"" (empty string)
null
undefined
NaN
document.all (used for backward compatibility)


*/

let x = false

if(x)
{
    console.log("Truthy Value");
    
}else{
     console.log(" X is the falsy Value");
}


let data = 0;
if(data)
{
    console.log("Truthy Value");
    
}else{
     console.log(" Data is the falsy Value");
}

let big = BigInt(0n);
if(big)
{
    console.log("Truthy Value");
}
else{
    console.log("Big Int is the Falsy value");
}


let emptyString = "";
if(emptyString)
{
    console.log("Truthy Value");
}
else 
{
     console.log("Empty String  is the Falsy value");
}


let n  = NaN;
if(n)
{
     console.log("Truthy Value");
}
else
{
    console.log("NaN is the Falsy value");
}

let nullValue = null;
if(nullValue)
{
     console.log("Truthy Value");
}
else{
 console.log("Null is the Falsy value");
}   


let notdefined ;
if(notdefined)
{
 console.log("Truthy Value");   
}
else
    {
        console.log("Undefined is the Falsy value ");
    }


