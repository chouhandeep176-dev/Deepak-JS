/* Event listner */

function addDescription(){

     let ele = document.querySelector(".click");
     let newEle = document.createElement("div");
        newEle.innerHTML = `<p>Lorem oluptatum! Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus qui pariatur ex debitis vitae ipsam voluptate. Aliquid similique, maiores ipsum saepe molestiae consequatur nisi ratione? Laborum inventore maxime voluptatum vel!
    </p>`;
        newEle.className = "new";


    if((clickCnt % 2) == 0){
        
    }else{
        ele.after(newEle);
    }

           clickCnt++;

console.log(clickCnt);
}

let ele = document.querySelector(".click");

let clickCnt = 1;

ele.addEventListener("click", addDescription)

