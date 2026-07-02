/* Conditionals */

let a = 2;
let b = 5;
let c = 10;

// "if" statement -->
if(a  < b){
    console.log(a, " is greater than," , b);
}

// "if-else" statement -->
if(a > b){ 
    console.log(a, " is greater than," , b);
}
else {
     console.log(b, " is greater than," , a);
}

// "if-else-if" statement -->
let marks = 97;

 if(marks >= 35 && marks < 60){
    console.log("Grade 'C' ")
 }
 else if(marks >= 60 && marks < 80){
    console.log("Grade 'B' ")
 }
 else if(marks >= 80 && marks < 90){
    console.log("Grade 'A' ")
 }
 else if(marks >= 90 && marks < 95){
    console.log("Grade 'A+' ")
 }
 else if(marks >= 95 && marks < 100){
    console.log("Grade 'A++' ")
 }
 else{
    console.log(" Invalid marks !!!")
 }

 // "Swith case" statement -->
 let v1 = BigInt;

 switch(v1){
    case 1: console.log("Number is '1' ");
    break;

    case 2: console.log("Number is '2' ");
    break;
 
    case 3: console.log("Number is '3' ");
    break;

    default: console.log("Number is not 1, 2 or 3 ");
 }