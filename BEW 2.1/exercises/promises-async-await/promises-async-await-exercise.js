const promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("done");
  }, 2000);
});

promise.then((value) => console.log(value));

let promiseChain = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve(1);

    reject("I just want to simulate an error with Promise Chaining");
  }, 1000);
});

promiseChain

  .then((value) => {
    console.log(value);

    return value + 2;
  })

  .then((value) => {
    console.log(value);

    return value;
  })

  .then((value) => {
    console.log(value * 3);
  });

let shouldFail = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("ok");

    reject("failed");
  }, 1000);
});

shouldFail

  .then((values) => console.log(values))

  .catch((error) => console.log("Error:", error));
