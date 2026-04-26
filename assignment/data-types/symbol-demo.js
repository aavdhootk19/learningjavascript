let sym1 = Symbol("testId");
let sym2 = Symbol("testId");

console.log(sym1 === sym2);       // false
console.log(typeof sym1);         // symbol
console.log(sym1.description);    // testId
