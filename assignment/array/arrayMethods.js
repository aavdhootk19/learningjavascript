

// Demo of Length 
const fruits = ["Banana", "Orange", "Apple", "Mango"];

console.log(fruits.length);


// we can set the property. after Setting the propert its is limit to the 2
fruits.length = 2
console.log(fruits);

// JavaScript Array toString()
const array2 = ["Mumbai", "Pune", "Banglore", "Delhi"];
console.log("To String method Demo :", array2.toString());

// JavaScript Array at()
console.log("Elemet at Index 2 ", array2.at(2));

// Join Method: It will join the all elemnts to the single string with the specifid saperator

let str = array2.join("---");
console.log(str);

//pop() method will remove last element of array
let popElement  = array2.pop();
console.log("Element is Popup from the Array:", popElement);

// Pop all element until array is empty
let array3 = ["Mumbai", "Pune", "Banglore", "Delhi"];
while(array3.length >= 1)
{
    console.log("Element is pop out ->> ", array3.pop());
}

// JavaScript Array push() : to push the element in array
let array4 = ["AK", "KK", "KL"];
array4.push("UFT");
console.log("Usage of Push method ", array4.toString());

// Shift method
const fruitsToShift = ["Banana", "Orange", "Apple", "Mango", "Paper"];
let shiftedFruit = fruitsToShift.shift();
console.log("Shift() method Demo :", shiftedFruit);

while(fruitsToShift.length >= 1)
{
    console.log(fruitsToShift.shift());
}


// Unshift() : The unshift() method adds a new element to an array (at the beginning), and "unshifts" older elements:
let cities = ["Pune", "Mumbai", "Delhi", "Banglore"];
console.log()

