/* Callback */

// function add(arr){
//     return arr.reduce((prev, curr) => {
//         return prev + curr;
//     });
// }

// function average(arr, arrSumCallback){
//     let sum = arrSumCallback(arr);
//     console.log("hello");
//     return sum / arr.length;
// }

// let arr = [1, 1, 1, 1];

// console.log(average(arr, add));

function callback(str){
    console.log(str);
}

function fun(str, callback){
    setTimeout(callback, 0);
    console.log(str);
}

fun("deepak",() => {
    callback("hello");
});