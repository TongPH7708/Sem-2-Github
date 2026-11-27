for(var i=1; i<=5 ; i++){
    console.log(i)
}

//Using 6, get the same result

for(var i=1; i<6 ; i++){
    console.log(i)
}

//WHILE LOOP
//Write a while loop that makes you do push up for 20 times

var i=1

while (i<=20){
    console.log("You did " + i + " push-ups");
    i++;
}


//Loops with Arrays

let fruits = ["Apple", "Banana", "Orange"]
for (let fruit of fruits){
    console.log(fruit)
}
//This an example of for ... of loop

//Loops with Objects
const user = {name:"Timmy", role:"Admin"}
Object.values(user).forEach(prop => {
    console.log(prop)
});

//Similar version to for ... of

for(const [key, value] of Object.entries(user)){
    console.log(`${key}: ${value}`)
}

//Array of Objects interaction with Loops
const listOfUser = [
    {
    name: "Timmy",
    age: "27",
    role: "Software Developer",
    experience: 60
    },
    {
    name: "Jimmy",
    age: "24",
    role: "Software Developer",
    experience: 24
    },
    {
    name: "Gimmy",
    age: "22",
    role: "Software Developer",
    experience: 30
    }

]

// Output the user's name, age, role and experience

for(const user of listOfUser){
    console.log(`This user's name is ${user.name}`)
    console.log(`This user's ${user.age} years old`)
    console.log(`This user's role is ${user.role}`)
    console.log(`This user's has ${user.experience} months of experience`)
}

//Modify the code above but the amount of experience has to be displayed as years/ months

for(const user of listOfUser){
    console.log(`This user's name is ${user.name}`)
    console.log(`This user's ${user.age} years old`)
    console.log(`This user's role is ${user.role}`)
    if(Number(user.experience) % 12 === 0){
        console.log(`This user's has ${Math.floor(Number(user.experience)/12)} years of experience`)
    } else{
    console.log(`This user's has ${Math.floor(Number(user.experience)/12)} years and ${Number(user.experience) % 12} months of experience`)}
}