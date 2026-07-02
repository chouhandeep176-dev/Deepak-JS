/* Manipulating attributes */

let p2 = document.querySelectorAll(".paragraphs")[1];
let p3 = document.querySelectorAll(".paragraphs")[1];

// get attribute -->
let att = p2.getAttribute("data-words");
console.log(att)

// set attribute -->
p2.setAttribute("class", "lightMode");

// has Attribute ? -->
console.log(p2.hasAttribute("class"));

// remove attribute -->
p2.removeAttribute("class");

// toggle the attribute -->
p2.toggleAttribute("class")
