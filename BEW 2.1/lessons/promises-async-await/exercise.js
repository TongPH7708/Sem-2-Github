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
