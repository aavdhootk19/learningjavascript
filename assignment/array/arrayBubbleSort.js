let array1 = [23,1,44,67,99,11000];

for(let i = 0 ; i < array1.length ; i++)
{
    for(let j = i +1 ; j < array1.length ; j++)
    {
        if(array1[i] > array1[j])
        {   
            let temp = array1[i];
            array1[i] = array1[j];
            array1[j] = temp;

        }


    }


}

console.log(array1);