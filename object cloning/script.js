/* Object cloning */

let obj1 = {
    name: "Deepak",
    age: 18, 
    ht: 5.8, 
    wt: 85,
    foodRate: {
        pizza: 7,
        burber: 8,
        kullche: 10
    }
};

// 1. Use of spread operator -->
let obj2 = {...obj1};
console.log("obj2 : ", obj2);

// 2. use of assign method -->
let obj3 = Object.assign({}, obj1);
console.log("obj3 : ", obj3);

// 3.Iterative method -->
function copy(orgObj) {
    let objNew = {};
    for(let key in orgObj){
        objNew[key] = orgObj[key];
    }
    return objNew;
}

let obj4 = copy(obj1);

console.log("obj4 : ", obj4);