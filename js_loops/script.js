/* For-in loop --> for objects */
let obj = {
    Name : 'Deepak', 
    age : 19, 
    skills : ['HTML', 'CSS', 'Javascript']
}
for(let key in obj){
    console.log(key, ' : ', obj[key])
}

/* for-of loop --> for iterables */
let Name = ['Deepak', 'Om', 'Arun', 'Jot'];
for(let nm of Name){
    console.log(nm);
}

/* for-each() method --> for arrays */
let nums = [12, 34, 32, 89];
nums.forEach( (val, index) => {
    console.log(val, 'is at index : ', index);
} )