
// Syntax
// const functionName = (parameters) => {  // function body  return result;};


const add =   (a,b,c) => (a+b+c);
console.log(add(10,10,100));


const greet = name => "Welcome to JavaScript "+name;
console.log(greet("Avdhoot"));

const multi = (a,b,c ) => a*b*b;
console.log(multi(10,20,3));

//  Arrow Function with Default Parameters
const defaultArrayFunction = (city= "Pune", aqi) => "Air Quality of "+city+" is" + aqi;
console.log(defaultArrayFunction(1));
console.log(defaultArrayFunction("Mumbai",1))


// return Object list 
const returnObj = (firstname , lastname) => {  return {
    firstname: firstname,
    lastname :lastname
} };

console.log(returnObj("Avdhoot", "Kulkaerni"));

const employeeObj = (name , age , salary )  => {
    return  
    {
        name : name,
        age: age,
        salary : salary;
    }
}

let emp1 = employeeObj("Avdhoot", 90,978701);
console.log(emp1);
