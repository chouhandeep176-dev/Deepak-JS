/* Attribute manipulatin */

let sec = document.querySelector("section");
// console.log(sec);

// get the attribute -->
console.log(sec.getAttribute("id"));

// set attribute -->
sec.setAttribute("class", "dark")

// has attribute -->
console.log(sec.hasAttribute("class"));

// remove attribute -->
sec.removeAttribute("class");
