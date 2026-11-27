//Arrow Function Syntax (don't declare with 'let', declare w/ constant)

const multiply = (a,b) => a * b

//Traditional Function Syntax

function traditionalMultiply(a,b){
    return a * b
}

//Display all items from an argument
const displayAll = (arr) => {
    for (item of arr){
        console.log(item)
    }
}

const phones =  ["iPhone", "Samsung", "Oppo"]
displayAll(phones)

const convertCMtoM = (cm) => {
    const m = cm/100
    return m
}

const lengthOfCarInCm = 300
console.log(convertCMtoM(lengthOfCarInCm))

//Write an arrow function that converts kgs to lbs, then return the result.

const convertKGtolbs = (kg) => {
    const lbs = kg * 2.20462
    return lbs
}

const weight = 30
const weightInLbs = convertKGtolbs(weight)
console.log(weightInLbs)

//Arrow function in callbacks
//What are callbacks

//For Example:
//.filter, .map, .reduce -> technically array methods to do specific actions
//.filter -> is to find only the elements that fit the specified criteria
//.map -> is essentially behaves like a for ... of loop but simpler, it will also create a new array
//.reduce -> used for calculating total/ accumulation of value

const list = [2,4,6,8]
//                      vDis da callbackv
const list2 = list.filter(num => num > 5)
console.log(list2)


//                            vThis da callbackv
const listMultiplied = list.map(num => num * 2)
console.log(listMultiplied)

// Callback examples without callback
const listSquared = list.map(function(num){
    return num * num
})
console.log(listSquared);

const sum = list.reduce((total, num) => total + num, 0 )
console.log(`The result of .reduce is ${sum}`)

//I want a product of the array using .reduce method, in an arrow function format

const product = list.reduce((total, num) => total * num)
console.log(`The product of the array is ${product}`)
