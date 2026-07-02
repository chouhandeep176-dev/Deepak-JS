// creating a symbol -->

let sym = Symbol("I am a Symbol");
console.log(sym);

// getting description of a symbol -->
console.log(sym.description);

// converting symbol into a string -->
let str = sym.toString();
console.log(typeof(str));

// symbols are unique -->
let sym1 = Symbol("description of the symbol");
let sym2 = Symbol("description of the symbol");

console.log(sym1 === sym2); // not same


// symbols are not enumerable -->
console.log();

let mySym = Symbol("mySym");

let obj = {
    "name" : "deepak",
    "age" : 18, 
    "ht" : 5.9, 
    [mySym] : ()=>{console.log("I am a hidden property !")}
};

for(let key in obj){
    console.log(key + " : " + obj[key]);
}

// symbols can be used to create hidden prooperty in obejct -->
console.log();
let hiddenProperty = obj[mySym];
hiddenProperty();

console.log(obj.mySym); // will result into undefined
