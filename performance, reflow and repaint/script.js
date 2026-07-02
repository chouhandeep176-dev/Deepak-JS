// code 1 ->
// let t1 = Number((performance.now()).toFixed(10));
// for(let i=1; i<=100; i++){
//     let para = document.createElement("p");
//     para.textContent = "Hi, I am para : " + i;
//     document.querySelector("html").appendChild(para);
// }
// let t2 = Number((performance.now()).toFixed(10));

// console.log(t2-t1);


// code 2 -->
let paraDiv = document.createElement("div");

let t3 = performance.now();
for(let i=1; i<100; i++){
    let p = document.createElement("p");
    p.textContent = "HI, I am para : " + i;
    paraDiv.appendChild(p);
}
let t4 = performance.now();
// document.querySelector("html").appendChild(paraDiv);

console.log("Performance of code 2 : " + (t4 - t3) + " seconds");


// code 3 (Use of document - fregment) ->

let df = document.createDocumentFragment();

for(let i=0; i<100; i++){
    let p1 = document.createElement("p");
    p1.textContent = "HI, I am para : " + i;
    df.appendChild(p1);
}

document.querySelector("html").appendChild(df);







