// Arithmetic operators -->

let a = "5";
let b = 5;

// Addition operator ->
console.log(a + " + " + b + " : " + (a + b) + " (Addition)");

// Subtraction operator ->
console.log(a + " - " + b + " : " + (a - b) + " (Subtraction)");

// Multiplation operator ->
console.log(a + " * " + b + " : " + (a * b) + " (Multiplation)");

// Power/Exponential operator ->
console.log(a + " ^ " + b + " : " + (a ** b) + " (Power/Exponential)");

// Modulo operator ->
console.log(a + " % " + b + " : " + (a % b) + " (Modulo/Remainder)");

// Division operator ->
console.log(a + " / " + b + " : " + (a / b) + " (Division)");

console.log();
// Relational operators -->

// greater Than operator ->
console.log(a + " > " + b + " : " + (a > b) + " (greater Than)");

// greater Than or equal to operator ->
console.log(a + " >= " + b + " : " + (a >= b) + " (greater Than or equal to)");

// less Than operator ->
console.log(a + " < " + b + " : " + (a < b) + " (less Than)");

// less Than or equal to operator ->
console.log(a + " <= " + b + " : " + (a <= b) + " (less Than or equal to)");

// loose equality operator ->
console.log(a + "(string) == " + b + " : " + (a == b) + " (loose equality)");

// Strict equality operator ->
console.log(a + "(string) === " + b + " : " + (a === b) + " (Strict equality)");

// not equal to operator ->
console.log(a + "(string) != " + b + " : " + (a != b) + " (not equal to)");

// Strictly not equal to operator ->
console.log(a + "(string) !== " + b + " : " + (a !== b) + " (Strictly not equal to)");


console.log();
// Post increment operator -->

let val = 5;
console.log("value before : " + val);
console.log("value with pre increment : " + ++val);
console.log("value after : " + val);


console.log();
// Post increment operator -->

let val2 = 5;
console.log("value before : " + val2);
console.log("value with post increment : " + val2++);
console.log("value after : " + val2);


console.log();
// Assignment operators shorthand -->

console.log("value = value + 5 or value += 5");
console.log("value = value - 5 or value -= 5");
console.log("value = value * 5 or value *= 5");
console.log("value = value / 5 or value /= 5");

console.log();
// Bitwise operators shorthand -->

console.log("4 and 3 : " + (4 & 3));
console.log("4 or 3 : " + (4 | 3));
console.log("4 xor 3 : " + (4 ^ 3));
console.log("not 0 : " + (~0)); // -ve number (-1)
console.log("001 << 2 : " + (1 << 2));
console.log("100 >> 2 : " + (4 >> 2));



