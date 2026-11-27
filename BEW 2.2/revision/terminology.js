/*
Keywords - Reserved words that are used as a command/do something specific
let
const
var
for
if/else
function
while

*/

// Variables : Something that holds a value
var someVariable = 5
let otherVariable = 10
const moreVariable = 20

//Rules for variables

/* 
1.Can be alphanumeric
2.Can contain certain symbols, such as _ or $
3.Cannot start with a number
4.Can start with a symbol
*/

//let 1moreVariable = 30 (invalid)
//let moreVariable = 30 (valid)

// let some_variable = 40 (valid)
// let some^variable = 50 (invalid)
// let some-variable = 50 (invalid)
// let some%variable = 50 (invalid)
// let some#variable = 50 (invalid)
// let _somevariable = 50 (valid)
// let $somevariable = 50 (valid)

//Variables and their Case Types

// let some_variable - snake_case type
// let someVariable - camelCase type
// let SomeVariable - PascalCase type/ UpperCamelCase type
// let SOME_VARIABLE - UPPER_SNAKE_CASE/ SCREAMING_SNAKE_CASE
// let some-variable - kebab-case

//Data Types - Type of data that is stored

// PRIMITIVE DATA TYPES
// String - alphanumeric / words/ something within the quotes
// Used to represent letters or numbers in a literal sense
//Booleans
//True or false
//Integers (in javascript, aka numbers); includes decimal numbers

// NON-PRIMITIVE DATA TYPES
// Array - []/ A collection of variables that will be arranged in numbered sequence; index starts at 0
// Object - A collection of variables that is represented by key - value pairs

//Operators
// = (Assignment Operator; because it assigns the value)

// COMPARISON OPERATORS
// == (Equality Operator) checks if left == right
// > (Greater than operator)
// < (Less than operator)
// >= (greater then or equal operator)
// <= (less than or equal operator)
// != (Inequality Operator - Returns true if left side is not equal to right side)

//STRICT EQUALITY & INEQUALITY
// === (Same as the equality operator but will also check data type, e.g. "9" (string) =/= 9 (number))
// !== (The opposite of strict equality operator)