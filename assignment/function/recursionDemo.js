


function recursionDemo(number)
{

    if(number === 0)
    {
        return 0;
    }
    else{

        return number + recursionDemo(number - 1 );
    }

}

let num = recursionDemo(10);
console.log(num);