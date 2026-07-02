// Promises -->

let getMePizza = (toping_1, toping_2)=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            let order = `Pizza with topings : ${toping_1}, ${toping_2} `;
            let calcelOrder = `Pizza got burned, sorry `;
            reject(calcelOrder); // order got rejected 
        }, 3000);
    })
}

let getMeBurger = ()=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            let order = `Burger with beef petty `;
            let calcelOrder = `Burger got eaten by monster `;
            resolve(order);
        }, 2000);
    })
}
let getMeFries = ()=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            let order = `Crispy fries with musterd sause`;
            let calcelOrder = `Fries got burned`;
            resolve(order);
        }, 2000);
    })
}

getMePizza("onion", "cheese").then((pizza)=>{
    console.log(pizza);
    return getMeBurger();
    
}).then((burger)=>{

    console.log(burger);
    return getMeFries();

}).then((fries)=>{

    console.log(fries);
    
}).catch((pizzaErr)=>{

    // eat fries if pizza got burned -->
    console.log(pizzaErr);
    getMeFries().then((fr)=>{
        console.log(fr);
    })

}).catch((burgerErr)=>{

    console.log(burgerErr);

}).catch((friesErr)=>{

    console.log(friesErr);

})

