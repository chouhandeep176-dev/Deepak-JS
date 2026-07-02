/* Callback Hell */

// wrong way to get synchronous functionlity -->
// function makeChai(paani, chaiPatti, chai){
//     setTimeout(() =>{
//         console.log(paani + " done");
//     }, 2000);

//     setTimeout(() =>{
//         console.log(chaiPatti + " done");
//     }, 2000);

//     setTimeout(() =>{
//         console.log(chai + " done");
//     }, 2000);

//     console.log("hello");
// }

// makeChai("mineral water", "agani", "herbal chai");

// correct way to get synchronous functionlity -->

function _makeChai(ingredients, callback){
    setTimeout(() => {
        console.log(ingredients + " Done");
        if(callback)
            callback();
    }, 2000);
}

let arr = ["mineral water", "agani", "herbal tea"];

_makeChai("Mineral water", () => {
    _makeChai("agani", () => {
        _makeChai("herbal tea", undefined)
    })
});