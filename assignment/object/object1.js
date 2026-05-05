
let obj1 = {
    studentName : "Avdhoot",
    StuId : 12,
    location : "Pune",
    mark : [99,79,90,56]


}

console.log("Data Type of Object :" + typeof obj1);
console.log("Student ID :"+ obj1.StuId);
console.log("Student Name :"+ obj1.studentName);
console.log("Studnet Location :"+ obj1.location);
console.log("Student Marks :"+ obj1.mark);


// wrong way to declaring object
console.log(obj1.proprtyName);
console.log(obj1);

// We can access variabled of Object via square bracket  []

console.log("***********  Accessig Variables With square Braket *************");
console.log(obj1["studentName"]);
console.log(obj1["StuId"]);
console.log(obj1["location"]);
console.log(obj1["mark"]);