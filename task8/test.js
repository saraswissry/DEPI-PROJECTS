
console.log(x); 
var x = 10;
console.log(x); 

// Example with let

try {
  console.log(y); // ReferenceError
} catch (e) {
  console.log(e.message);
}
let y = 5;
console.log(y); // Output: 5

// Example with const

try {
  console.log(z); // ReferenceError
} catch (e) {
  console.log(e.message);
}
const z = 5;
console.log(z); // Output: 5

// Let and Const Block Scoping

{
  let a = 10;
  const b = 20;
  console.log("Inside block: ", a, b); // Output: 10, 20
}
try {
  console.log(a); // ReferenceError
} catch (e) {
  console.log(e.message);
}
try {
  console.log(b); // ReferenceError
} catch (e) {
  console.log(e.message);
}
blockScopeExample();

// Else If Example
console.log("\nElse If Example:");
let n = 5;

if (n > 10) {
  console.log("greater than 10");
} else if (n > 5) {
  console.log(" greater than 5 but less than or equal to 10");
} else if (n > 0) {
  console.log(" positive but less than or equal to 5");
} else {
  console.log(" zero or negative");
}


console.log("\nSwitch Statement Example (Case 1):");
n = 2;

switch (n) {
  case 1:
    console.log("Case 1: n is 1");
    break;
  case 2:
    console.log("Case 2: n is 2");
    break;
  case 3:
    console.log("Case 3: n is 3");
    break;
  default:
    console.log("Default case: n is not 1, 2, or 3");
}

// Switch  (Case 2) - Day of the Week
console.log("\nSwitch Statement Example (Case 2):");
let dayNumber = new Date().getDay();
let dayName;

switch (dayNumber) {
  case 0:
    dayName = "Sunday";
    break;
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  case 4:
    dayName = "Thursday";
    break;
  case 5:
    dayName = "Friday";
    break;
  case 6:
    dayName = "Saturday";
    break;
  default:
    dayName = "Invalid day";
}

console.log("Today is " + dayName);

// While Loop Example

let i = 1;
while (i <= 10) {
  console.log(i);
  i++;
}

// While Loop Example - Even Numbers Only

i = 1;
while (i <= 10) {
  if (i % 2 === 0) {
    console.log(i);
  }
  i++;
}

// Do/While Loop Example

i = 1;
do {
  console.log(i);
  i++;
} while (i <= 5);

// For Loop Example (Simple)

for (i = 1; i <= 10; i++) {
  console.log(i);
}

// For Loop Example (Reverse Order)

for (i = 10; i >= 1; i--) {
  console.log(i);
}

// For Loop with Multiple Variables

for (let i = 0, j = 10; i <= 10; i++, j--) {
  console.log(`Product of ${i} and ${j} is: `, i * j);
}

// For/In Loop Example
;
const obj = { a: 1, b: 2, c: 3 };

for (let key in obj) {
  console.log(`${key}: ${obj[key]}`);
}

// Break and Continue Example

for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    break; // Exit the loop when i is 5
  }
  console.log(i);
}


for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    continue; 
  }
  console.log(i);
}


