let anArray = [10, 20, 30, 40]

let anObject = {
    a:10, 
    b:20,
    c:"Some words",
    d: [50, 60, 70, 80]
}

let anotherArray = [
    anObject,
    {id: 101,
    name: "Check"
    },
    {oID: 203,
     name: "This"
    },
    [304,
     "Out"
    ]
]

console.log(anotherArray[3][0])