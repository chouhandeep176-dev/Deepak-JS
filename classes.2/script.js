
// class -->

class employee{

    // attributes -->
    id;
    #salary; // private data member
    post;

    // constructor -->
    constructor(id, salary, post){

        this.#salary = salary;
        this.id = id;
        this.post = post;
    }

    // Behaviour -->
    incSalary(){
        console.log("Current salary is", this.#salary);
        this.#salary += 2000;
        console.log("Incremented salary is", this.#salary);
    }

    // setter -->
    set setSalary(salary){
        this.#salary = salary;
    }

    // getter -->
    get getSalary(){
        return this.#salary;
    }

};

let deepak = new employee(456, 20000, "CEO");

deepak.setSalary = 50000;
console.log(deepak.getSalary);

// console.log(deepak.id);

// console.log(deepak.#salary); can not access private data



