

let fruits = {Bananas:300, Oranges:200, Apples:500};



for(let [fruit, amount] of Object.entries(fruits))
{
console.log("Name of fruit", fruit ,"& Amount of frunit ",amount );


}


let emp = {"Avdhoot" : "GCM3", "Amit": "GCM4", "Sumit": "KAKA"};

for(let [name, designation] of Object.entries(emp))
{
    console.log("Name of emp ", name, " & designation of emp ", designation);
}

// State and City Example with Object.entry()

let city = { "Maharashtra" : "Mumbai", "Karnataka": "Bengaluru" , "Tamil Nadu": "Chennai"};

for(let [state , capital] of Object.entries(city))
{

console.log(" State name is" , state , " & capital is", capital);

}