

function Person(name, age , salary, color)
{
    this.name = name;
    this.age = age;
    this.salary = salary;
    this.color = color;
}

let mother =new  Person("Avdhoot", 34 , 1000, "Red");
console.log(mother);


//********************* Default value of Object ****************/

function Employee(name , age , department)
{
this.name = name;
this.age = age;
this.department = department;
this.tag = "DefaultTag";
this.city = null
}

const emp1 = new Employee("Avdhoot", 50 , "HR");
console.log(emp1);

// Add propert to the Object

emp1.city = "Pune";
console.log(emp1);