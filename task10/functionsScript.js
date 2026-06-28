function printVariables(value1, value2, value3) {
    console.log(localVar); 

    
    var localVar = 3; 
    testingVar = 5; 

    
    console.log('Inside function - localVar:', localVar); // 3
    console.log('Inside function - testingVar:', testingVar); // 5

    
    console.log('Arguments:', arguments); 
    return [value1 ?? "default1", value2 ?? "default2", value3 ?? "default3"];
}


function getUserName() {
    let userName;
    do {
        userName = prompt("Enter your name (required):");
    } while (!userName); 
        return userName;
}
