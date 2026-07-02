// task 1 
function greetUser(name, callback){
    setTimeout(()=>{
        console.log("Hello " + name);
        callback();
    }, 2000);
}

// task 2
function wishUser(wish, callback){
    setTimeout(()=>{
        console.log("good " + wish);
        callback();
    }, 2000);
}

// task 3 
function byeUser(name){
    setTimeout(()=>{
        console.log("Bye " + name);
    }, 2000);
}



greetUser("Deepak", ()=>{
    wishUser("Morning", ()=>{
        byeUser("Deepak");
    })
})


