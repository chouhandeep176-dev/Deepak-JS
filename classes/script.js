/* Classes in Javascript */

class employee{

    // data member -->
    id;
    Name;
    salary; // private
    skills;

    constructor(id, Name, salary, skills){
        this.id = id;
        this.Name = Name;
        this.salary = salary;
        this.skills = skills;
    }

    // member funtions -->

    // setter -->
    set setId(id){
        this.id = id;
    }

    set SetSalary(salary){
        this.salary = salary;
    }

    get getSalry(){
        return this.salary;
    }

    introduce(Name){
        console.log('Hello ,', Name, '! Glad tp meet you, My Name is',
         this.Name, 'and my current skills are as follow');

         console.log(this.skills);

         console.log('. I am lookin forward to work with you.');
    }

    showSkills(){
        console.log('Skiils are as follow');
        console.log(this.skills);
    }

};

let deepak = new employee('t2l54', 'Deepak', 800000000000, 
    ['HTML', 'CSS', 'JavaScript', 'C++']);

// deepak.setId = 'd23';
// console.log(deepak.id);



// deepak.SetSalary = 80000;
// let sal = deepak.getSalry;
// console.log(sal);

// deepak.salary = 8000000;
// deepak.id = '243tl';
// deepak.Name = 'Deepak';
// deepak.skills = ['HTML', 'CSS', 'JavaScript', 'C++'];

console.log('*Salry of deepak $', deepak.salary);
console.log('*ID of deepak is', deepak.id);
console.log('*Skills of deepak are as follow');
console.log(deepak.skills)

// deepak.introduce('Aryan');