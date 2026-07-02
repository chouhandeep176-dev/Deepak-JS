// Function Call Stack -->

function C(){

    console.log("Start of 'C' function"); // 3
    console.log("End of 'C' function"); // 4

}

function B(){

    console.log("Start of 'B' function"); // 2
    C();
    console.log("End of 'B' function"); // 5

}

function A(){

    console.log("Start of 'A' function"); // 1
    B();
    console.log("End of 'A' function"); // 6

}

A(); // Funciton call to A()