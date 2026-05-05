

let  n = 5

for(let i = 1 ; i <= 50 ; i++)
{
    if(i % 5 == 0 || i % 3 ==0)
    {
        continue;
    }
    else{
        console.log(i);
    }

}