// Functions -->


// functions with patameters ->
function average(num1, num2, num3){

    let avg = (num1 + num2 + num3)/3;
    console.log("Average is :", avg);

}

average(2, 2, 2);


// Functons with return statement ->
function add(a, b){

    let ans = a + b;
    return ans;

    // unreachable statements -> 
    let num = 7;
    console.log(num);

}

let addition = add(5, 10);
console.log("Addition is :", addition);


// Functions expression ->
const greet = function(user){
    console.log("good morning", user, "!");
}

greet("deepak");


// Arrow function ->
const printNumbers = (start, end) =>{
    for(let i=start; i<=end; i++){
        console.log(i + "");
    }
}

printNumbers(5, 10);
