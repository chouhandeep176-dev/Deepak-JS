/* Class in JavaScript */

class mobile{

    cameraRes;
    storage;
    ht;

    // set values -->
    set setCmeraRes(cameraRes){
        this.cameraRes = cameraRes;
    }
    
    set setStorage(storage){
        this.storage = storage;
    }
    
    set setHt(ht){
        this.ht = ht;
    }

    // get values -->
    get getCameraRes(){
        return this.cameraRes;
    }
    
    get getStorage(){
        return this.storage;
    }
    
    get getHt(){
        return this.ht;
    }

    // constructor -->
    constructor(_cameraRes, _storage, _ht){
        this.cameraRes = _cameraRes;
        this.storage = _storage;
        this.ht = _ht;
    } 
    
    // member function
    info (Name = `User`){
        console.log(`Hello ${Name}, This Mobile set has ${this.cameraRes}mg Cemera, ${this.storage}gb storage and ${this.ht}in height`);
    }
};

let vivo = new mobile();

// set values -->
vivo.setCmeraRes = 64;
vivo.setHt = 5.5;
vivo.setStorage = 128;

// get values -->
let cam = vivo.getCameraRes;
let srg = vivo.storage;
let ht = vivo.ht;

console.log(`Camera resolution is : ${cam} `)
console.log(`Storage is : ${srg} `)
console.log(`Height is : ${ht} `)

// vivo.info(`Deepak`);