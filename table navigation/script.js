/* Manipulating table in a DOM */


// access table -->
let tab = document.querySelector("table")

// access caption -->
let cap = tab.caption;
cap.style.color = "cyan";

// access rows --.>
let rows = tab.rows;
console.log(rows)

// access thead -->
let thd = tab.tHead;
console.log(thd)

// access tfoot -->
let tft = tab.tFoot;
console.log(tft)
