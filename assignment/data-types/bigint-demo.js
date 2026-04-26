

let bigIntValue = BigInt(Number.MAX_SAFE_INTEGER)   ; // Using 'n' to denote a BigInt

console.log("BigInt Value:", bigIntValue);
console.log("Type of BigInt Value:", typeof bigIntValue);

// Add `1`, `2`, and `3` to it — observe where the result stops changing
bigIntValue = bigIntValue + '1'; // Adding 1 as a BigInt


bigIntValue = bigIntValue +10;
console.log("Updated BigInt Value:", bigIntValue);
/*
let max = Number.MAX_SAFE_INTEGER;
console.log("Max Safe Integer + 1:", max + 1);  // 9007199254740992
console.log("Max Safe Integer + 2:", max + 2);  // 9007199254740992
console.log("Max Safe Integer + 3:", max + 3);  // 9007199254740994

*/
// Fix with BigInt
let bigMax = 9007199254740991n;
console.log(bigMax + 1n);  // 9007199254740992n
console.log(bigMax + 2n);  // 9007199254740993n
console.log(bigMax + 3n);  // 9007199254740994n
