// Promises

function divide(a, b){
    return new Promise((resolve, reject)=>{
        if(a/b == Infinity || a/b == "NaN"){
            reject("Invalid division")
        }
        else{
            resolve(a/b);
        }
    })
}

let a = 6;
let b = 0;
let p = divide(a, b);
p.then((val)=>{
    console.log(val);
}).catch((err)=>{
    console.log(err);
})