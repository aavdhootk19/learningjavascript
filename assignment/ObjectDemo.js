 // Object in Javascript 

 let emp = {
    name : "Avdhoot",
    Salary : 45000,
    department : "HR",
    designation : "Associate",
   nested: {"data1": "X" }

 }; 

 console.log(emp.Salary);
 console.log(emp.name);
console.log(emp.department);

console.log(emp.designation);
console.log(emp.nested);

let data2 = {}
console.log(typeof data2);

let nullObj = null;  
console.log(typeof nullObj);

let undefinedObj = undefined;
console.log(typeof undefinedObj);


let Obj1 ={
   "Val" : "SS",
   "Data" : "SS"

}



let Obj2
 = {
   "miss" : "miss",
   "data" : "data"
}

let array = [Obj1, Obj2];

delete   Obj2.data;
console.log(Obj2);

console.log