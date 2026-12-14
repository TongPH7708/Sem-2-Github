let promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    let age = 25;
    if (age < 21) {
      reject("YOU. SHALL. NOT. PASS!!!");
    } else {
      resolve("Right this way, sir");
    }
  }, 2000);
});

console.log(promise);

//You need to use something called Then and Catch
promise
  .then((value) => console.log(value)) //Promise is resolved
  .catch((error) => console.log("Error:", error))
  .finally(() => console.log("Promise is settled!")); //Q: Can you put argument in .finally?
//Well yes, but actually no, as the value will always be undifined

let promiseChain = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve(1);
    reject("I just want to simulate an error with Promise Chaining");
  }, 1000);
});

promiseChain
  .then((value) => {
    console.log("First .then() value:", value);
    return value + 1;
  })
  .then((value) => {
    console.log("Second .then() value:", value);
    //Error propagation - to spread, multiply or transmit something
    //Meaning you are transmitting an error mid-way
    throw new Error("Error in the second promise") //Toggle this line to see the difference
    return value + 5;
  })
  .then((finalValue) => {
    console.log("Final value of last .then is: ", finalValue);
  })
  .catch((error) => console.log("Error:", error))
  .finally(() => console.log("Clean-up actions"))


//Promise API (Promise.all)

const promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise 1 completed")
    }, 2000)
})

const promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        //resolve("Promise 2 completed")
        reject("Promise 2 error")
    }, 1000)
})

Promise.all([promise1, promise2])
.then(values => console.log(values))
.catch(error => console.log("Error:", error))

//Basically two promises put together
