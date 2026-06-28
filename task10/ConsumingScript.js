
printVariables(1, 2, 3);


let result = printVariables(10, 20, 30);
console.log('Returned values:', result); // Should print: [10, 20, 30]


result = printVariables(3, 5);
console.log('Returned values with missing parameters:', result); // Should print: [3, 5, "default3"]

// Call the function with too many parameters
result = printVariables(1, 2, 3, 4, 5);
console.log('Returned values with extra parameters:', result); // Prints the first three, extra ignored

printVariables(1, 2, 3, 4, 5); // Arguments will print all the provided parameters


console.log('Outside before function call - localVar:', typeof localVar); // 'undefined'
console.log('Outside before function call - testingVar:', typeof testingVar); // 'undefined'


printVariables(1, 2, 3);
console.log('Outside after function call - localVar:', typeof localVar); 
console.log('Outside after function call - testingVar:', testingVar); 
let localVar = 90;
console.log('Before function call - localVar:', localVar); // 90

// Call the function
printVariables(1, 2, 3);

console.log('After function call - localVar:', localVar); // 90 

