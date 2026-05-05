
// - ✅ Write for loops to iterate through arrays

let data  = [1,24,55,66,89,0.9];

for(let i = 0 ; i < data.length ; i++)
{
    console.log(data[i]);
}

// - ✅ Use for...of loops for cleaner array iteration

console.log("************************ Example of For OF Loop ************************");
for(let i of data)
{
    console.log(i)
}

// - ✅ Use while loops for conditional iteration

let num  = 15;
let sum  = 0;
while(num >= 1)
{
    sum  = sum + num;
    num--;


}
console.log("Addition of number with While loop "+ sum);

//- ✅ Use do...while loops for execute-at-least-once scenarios

let num1 = 20;
let sum1 = 0;
do{
sum1 = sum1 + num1;
num1--;

}while(num1 >= 0)

console.log("Perform addition with Do while Loop "+ sum1);

// - ✅ Apply break example

console.log("*************************************** Break Example Demo ***************************************")
