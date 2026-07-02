// Genrator function -->

function* printElement(arr){

    for(let i=0; i<arr.length; i++){
        yield arr[i];
    }

}

let arr = ["hi", "ki", "haal", "chaal", "dosto"];

let arrEleGen = printElement(arr);

console.log(arrEleGen.next().value);
console.log(arrEleGen.next().value);

console.log(arrEleGen.return(0));

console.log(arrEleGen.next().value);
console.log(arrEleGen.next().value);
console.log(arrEleGen.next().value);

















// function* table(num){

//     let temp = num;

//     while(1){
//         yield num;
//         num += temp;
//     }

// }

// let tbl = table(5);
// for(let i=0; i<10; i++){

//     if(i == 5){
//         console.log(tbl.return(0));
//     }

//     console.log(tbl.next().value);
// }