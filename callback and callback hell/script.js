// callback and callback-hell -->

function takeBath(soap, towel, callback){
    setTimeout(()=>{
        console.log("I am taking a Bath in morning :)");
        callback();
    }, 2000);
}

function walk(km, callback){
    setTimeout(()=>{
        console.log(`I am going to walk ${km}, :)`);
        callback();
    }, 3000);
}

function breakfast(f1, f2){
    setTimeout(()=>{
        console.log(`I am having ${f1} and ${f2} for breakfast ;)`);
    }, 4000);
}

// callback hell -->

takeBath("no. 1", "green towel", ()=>{
    walk("3", ()=>{
        breakfast("Bread", "Butter");
    })
})



/* What not to do --> */

// takeBath("no. 1", "green towel");

// walk("2");

// breakfast("bread", "butter");