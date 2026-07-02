// Accessing childs using DOM properties

let lists = Array.from(document.getElementsByClassName("list-box"));
let firstBox = lists[0];
let secondBox = lists[lists.length-1];

// first child -->
let firstCh = firstBox.firstChild;
// console.log(firstCh)

// firstmElement child -->
let firstEleCh = firstBox.firstElementChild;
// console.log(firstEleCh);

// last child -->
let lastCh = secondBox.lastChild;
// console.log(lastCh);

// last element child -->
let lastEleCh = secondBox.lastElementChild;
// console.log(lastEleCh.lastElementChild);

// child Nodes -->
let childArr = Array.from(secondBox.childNodes);
// console.log(childArr);

console.log(secondBox.children);
