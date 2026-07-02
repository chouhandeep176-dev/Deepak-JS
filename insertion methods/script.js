/* insertion methods */
let ul = document.querySelector(".list-of-fruits-container").lastElementChild;
console.log(ul);

// innerHTML() method -->
// ul.innerHTML = ul.innerHTML + "<li> hello, i am not a fruit </li>";

// create and append a Node -->
// let newFruit = document.createElement("li");
// newFruit.innerText = "New - fruit";
// ul.appendChild(newFruit);

// append() method -->
let newLi = document.createElement("li");
newLi.innerText = "New - li";
// ul.append(newLi);

// prepend() method -->
let firstLi = document.createElement("li");
firstLi.innerText = "first - li";
// ul.prepend(firstLi);

// before() method -->
let newEle = document.createElement("h2");
newEle.innerText = "Healthy fruites :-"
newEle.className = 'fruit-list';
newEle.style.color = "pink";

ul.before(newEle);

// after -->
let afterEle = document.createElement("h2");
afterEle.innerText = "bye"
afterEle.className = "fruit-list";
ul.after(afterEle);