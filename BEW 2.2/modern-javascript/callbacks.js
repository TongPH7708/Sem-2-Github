function greet(somethingElse){
    console.log("Hello")
    somethingElse() //here we are calling back the function passed as an argument
}
//Notice how hello will be outputted first, followed by what we passed in as an argument below?
//Think of it essentially as calling an argument passed in as a function, that is a callback
greet(function sayName(){
    console.log("Jessie")
})

function outsideCalledFunction(passAFunctionHere){
    passAFunctionHere()
    console.log("This is a normal console log from the native function itself")
}

function insideFunction1(){
    console.log("This is from the first insideFunction")
}

function insideFunction2(){
    console.log("This is from the second insideFunction")
}

outsideCalledFunction(insideFunction1)
outsideCalledFunction(insideFunction2)
