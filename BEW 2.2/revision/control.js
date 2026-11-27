const trueStatement = true

if (trueStatement){
    console.log("This statement is true")
}else{
    console.log("This statement is false")
}

//Using Comparison Operators
const marks = 59
const failGrade = 59

if (marks <= failGrade){
    console.log("Fail")
} else {
    console.log("Congrats")
}

//Write if else, but repeated
if (marks > failGrade){
    console.log("Pass")
} else {
    console.log("Fail")
}

let otHours = 20
let standardPay = 8
let minimumHours = 40

//Calculate the amount of OT pay, if you have OT for more than 15 hours, the rate is 2x the standard rate, otherwise you get 1.5x the standard rate

if (otHours > 15){
    let otPay = standardPay * 2;
    console.log("Your pay is " + otPay * otHours)
} else {
    let otPay = standardPay * 1.5;
    console.log("Your pay is " + otPay * otHours)
};

