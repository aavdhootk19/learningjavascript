

function defaultValuesDemo(name, age =20 , mark = 35.00 , location = "Pune")
{
    return {
        name : name,
        age : age,
        mark : mark,
        location : location
    }

}

let obj1 =  defaultValuesDemo("Mark", 35 , 60.60, "Mumbai");
console.log(obj1);


//******************************************** */
