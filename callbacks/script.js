// sync. code --> (task1 -> task2 -> task3)

function task1(value, callback) {
  setTimeout(() => {

    value += 1;
    console.log(`task 1 result : ${value}`);
    callback(value) // task 2

  }, 2000);
}

function task2(value, callback) {
  setTimeout(() => {

    value += 1;
    console.log(`task 2 result : ${value}`);
    callback(value); // task 3

  }, 2000);
}

function task3(value, callback) {
  setTimeout(() => {

    value += 1;
    console.log(`task 3 result : ${value}`);
    callback(value)

  }, 2000);
}

// execute tasks 1 after other -->
let value = 0;

task1(value, (task1_ans) => {
    task2(task1_ans, (task2_ans) => {
        task3(task2_ans, (task3_ans) => {
            setTimeout(() => {
                console.log(`final result ${task3_ans}`);
            }, 2000);
        });
    });
})
