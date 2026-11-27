//Object Destructuring
const student = {
    name: "John Doe",
    age: 18,
    grade: "Diploma",
    parents:{
        father: "Mark",
        mother: "Marry"
    }
}

const name = student.name //lmao get rekted n00b

const {age, grade} = student //am pro (destructuring)

const {parents: {father, mother}} = student
const {parents} = student

console.log(name)
console.log(age)
console.log(grade)
console.log(father)
console.log(mother)


//Destructuring Arrays

const colors = ['Red', 'Green', 'Blue']
const [r, g, b] = colors
console.log(r)
console.log(g)
console.log(b)

//Destructuring Function Parameters

function greetPerson({name, age}){
    console.log(`Hello, ${name}. You are ${age} years old`)
}

const person ={
    name: "Jackie Chan",
    age: 67
}

greetPerson(person)

//Write me the above function, name it greetPersonWithoutDestructuring (damn thats a long name), do it the way without destructuring.
//The call of the function has to be the same, only passing person as an entire object variable in.

//end product: greetPersonWithoutDestructuring(person)

function greetPersonWithoutDestructuring(name, age){
    name = person.name
    age = person.age
    console.log(`Hello, ${name}. You are ${age} years old`)
}

greetPersonWithoutDestructuring(person)

//Default values with destructuring

const car = {
    brand: "Toyota",
    model: "Camry",
    color: "Blue" //default value, the one in the object has priority
}

const {brand, model, color = "Black"} = car
console.log(color)

//You can do the same thing with arrays

const shoes = ['Air Jordan', 'Yeezy', 'Pallas']
const [firstShoe, secondShoe, thirdShoe = 'Adidas'] = shoes