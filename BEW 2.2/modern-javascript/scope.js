//Variable Scope and Definitions

//2 different types of scope (technically 3)
//-Function Scope
//-Block Scope
//-Global Scope (By default)

//Keywords to declare a variable
/*
var - Function Scope
let - Block Scope
const - Block Scope
*/

//What is Scope?
//Scope is the area of code in which a variable is relavant/in use
//Commonly defined by curly brackets (like loops/if else/functions)
//Scope is defined by curly brackets

var name = 'jack';

if(true){
    var name = "John"
    console.log(name)
}

console.log(name);

//(So essentially if var/ a function scope is if it is used in a function, only the one in the function is valid, anything outside of it isn't valid anymore)

//Use block-scoped declaration: let and const

let fruit = "Apple"

if(true){
    let fruit = "Banana"
    console.log(fruit)
}

console.log(fruit)

//The difference between var and const is that you cannot reassign the const variable
const car = 'Toyota'

if (true){
    const car = 'Honda';
    console.log(car);
    if(true){
        //const car = 'Mazda'
        console.log(car)
    }
}

console.log(car);

//Block scoped variables have multiple instances, if there is one outside a function and one in it, the one in the function will still
//be as valid as the one outside the function, but the function instance can only be valid in the function

const ball = ["volleyball", "basketball", "football"]
ball.push("American Football")