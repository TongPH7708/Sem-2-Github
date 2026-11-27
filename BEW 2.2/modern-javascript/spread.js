//Spread Operator (...)
const nums1 = [1,2,3]
const nums2 = [4,5,6]
const nums3 = [...nums1, ...nums2] //combines both into one (w/o brackets)
console.log(nums3)

const numsWithoutSpread = [nums1, nums2] //combines both into one (w/ brackets)
console.log(numsWithoutSpread)

//Spread Operator with Objects
const person ={
    name: "John Doe",
    age: 18
}

const student = {
    ...person,
    grade: "Diploma"
}

console.log(student)

const studentWithoutSpread = {
    person,
    grade: "Diploma"
}

console.log(studentWithoutSpread)

//Using Spread Operator in Function Arguments

function sum(a, b, c){
    return a+b+c
}

const listOfNums = [15,30,45]
console.log(sum(...listOfNums))


//Destructuring + Spread Operator Together
//Arrays
const phones = ["iPhone", "Samsung", "Oppo", "Vivo", "Nokia"]
const [first, ...rest] = phones
console.log(first)
console.log(...rest)

//Object
const phone = {
    brand: "Apple",
    name: "iPhone 18 Pro Max",
    year: 2026
}

const updatedPhone = {
    ...phone,
    name: "iPhone Trio"
}

console.log(updatedPhone)

//Combining destructuring and Spread in Function Arguments
const printSoldierInfo = ({name, ...rest}) =>{
    console.log(name)
    console.log(rest)
}

const soldier = {
    id: 101,
    name: "George Washington",
    age: 32,
    rank: "Captain"
}
printSoldierInfo(soldier)