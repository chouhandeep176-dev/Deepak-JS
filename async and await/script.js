// asycn and await -->

function wake() {

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("I woke up...");
      resolve();
    }, 2000);
  });

}

function breakfast() {

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("I ate breakfast...");
      resolve();
    }, 2000);
  });

}

function goCollege() {

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("I went to college...");
      resolve();
    }, 2000);
  });

}

(async function () {

  await wake();
  await breakfast();
  await goCollege();
  
  setTimeout(() => {
    console.log("End of program");
  }, 2000);
})()

