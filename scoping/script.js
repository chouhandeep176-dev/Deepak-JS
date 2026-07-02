/* Variable scoping */

// Global-scope -->
let Name = 'Deepak';

function sayName(){
    console.log('hello, ', Name);
    if(true)
        console.log(Name);
}

sayName();

// funtion-scope --> 
function func(){
    for(let i=0; i<2; i++){
        if(1){
            var val = 5;
        }
    }


    if('s' == 's'){
        console.log(val);
    }
}

func();

// block-scope -->
function block(){
    if(true){
        let a = 10;
        console.log(a);
    }

    // console.log(a); not accessible 
}

block();