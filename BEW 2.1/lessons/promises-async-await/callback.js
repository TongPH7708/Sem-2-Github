function greet(name, callback) {
    console.log('Hello ' + name);
    callback();
}

// The function passed as the second argument is the callback
greet('John', function() {
    console.log('This is a callback function');
});

//The function that you pass in can be used as an argument

function task1(callback) {
    setTimeout(function() {
        console.log('Hell bows to me');
        callback();
    }, 2000);
}

function task2(callback) {
    setTimeout(function() {
        console.log('For I am');
        callback();
    }, 3000);
}

// This leads to a "pyramid of doom" or "callback hell"
task1(function() {
    task2(function() {
        console.log('Doom');
    });
});

//Gell bows to me, for I am, DOOM

