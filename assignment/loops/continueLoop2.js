
let data = ["A", "B", "C", "E", "F"];

for(let i = 0 ; i < data.length ; i++)
{   
    if(data[i]  === "A" || data[i] === "E")
    {
        continue;
    }
    else{
        console.log(data[i]);

    }

}