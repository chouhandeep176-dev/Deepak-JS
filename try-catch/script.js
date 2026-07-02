/* Try - catch block */

try{
    let arr = [1, 23, 24, 67];
    console.log(arr[2]);
}
catch(err){
    console.log("Your code has following error : ");
    console.log(err);
}
finally{
    console.log("Program exited");
}


// use of finally 
function divide(a, b){
    try{
        if(typeof(a) != "number" || typeof(b) != "number")
            throw new Error("Input is not a number!");

        console.log("Division is : ", a/b);
    }
    catch(err){
        console.log("Division not possible because of following reason :");
        console.log(err);
        return;
    }
    finally{
        console.log("Thanks for using the this function :)")
    }
}

divide("10", 5);

// let a = 1;
// console.log(typeof(a));