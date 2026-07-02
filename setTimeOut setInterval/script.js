
function addStr(ele){

  let arr = ['>', '<', '^'];
  let idx = (Math.trunc((Math.random())*10)%3);
  let newEle = document.createElement("span");
  newEle.innerHTML = `<span style="font-size: 2rem;" >${arr[idx]} </span>`;
  ele.after(newEle);

  ele = newEle;
}

let ele = document.querySelector("span");


// setTimeOut method -->
// setTimeout(addStr, 3000, ele, newEle);

// setInterval(addStr, 500, ele)
