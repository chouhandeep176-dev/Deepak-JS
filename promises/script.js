/* Promises */

function getData(request){
    obj = {
        "hi": "hi nice no see you",
        "bye": "See you again "
    }

    return new Promise((resolve, reject) =>{
        setTimeout( () => {
            if(obj[request])
                resolve(obj[request]);
            else
                reject("Invalid request --> " + request);
        }, 2000);
    });
    
}

let response = getData("namaste");

response.then((result)=>{
    console.log(result);
});

response.catch((error)=>{
    console.log(error);
});

response.finally(()=>{
    console.log("done")
})

// console.log(getData("bcav"));