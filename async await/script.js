// Async and Await -->

function bakeBread(){
    return new Promise ((resolve, reject) => {setTimeout(() => {
        console.log("baking the bread");
        resolve();
    }, 2000);
    })
}

function makingCream(){
    return new Promise ((resolve, reject) => {setTimeout(() => {
        console.log("Making the cream");
        resolve();
    }, 2000);
    })
}

function DecoraingCake(){
    return new Promise ((resolve, reject) => {setTimeout(() => {
        console.log("Decorating the Cake");
        resolve();
    }, 2000);
    })
}

async function temp(){
    await bakeBread();
    await makingCream();
    await DecoraingCake();
}

temp();
