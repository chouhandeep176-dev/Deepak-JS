// promises -->

let promise = new Promise((resolve, reject) => {
   
    setTimeout(()=>{

        let flag = false;
        if(flag == true){
            resolve("task completed")
        }
        else{
            reject("failure")
        }

    }, 2000)

});

promise.then((resolve) => {
    console.log(resolve);
    console.log("other task")
}).catch((error) =>{
    console.log(error)
})


// promise chaining -->

function task1(value){
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            value++;
            let str = "task 1 complete with value : " + value;
            resolve([str, value]);
        }, 2000);

    })
}

function task2(value){
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            value++;
            let str = "task 2 complete with value : " + value;
            resolve([str, value]);
        }, 2000);

    })
}

function task3(value){
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            value++;
            let str = "task 3 complete with value : " + value;
            resolve([str, value]);
        }, 2000);

    })
}

let val = 0;
task1(val).then((resolve) => {

    console.log(resolve[0])
    task1_ans = resolve[1]

    return task2(task1_ans)

}).then((resolve) => {

    console.log(resolve[0]);
    task2_ans = resolve[1];

    return task3(task2_ans);

}).then((resolve) => {

    console.log(resolve[0]);
    
    setTimeout(() => {
        console.log("all tasks completed ");
    }, 2000);

}).catch((error) => {

    console.log(error)

})

