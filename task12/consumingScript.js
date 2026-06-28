// Import the functions (if using a module system)
// Otherwise, just include both script files in your HTML

// Array of numbers
const numbers = [2, 1, 3, 2, 7, 2, 8, 4, 3, 6, 10, 9, 12];

// Sort and print the array
sortAndPrintArray(numbers);

// Filter numbers larger than 5
const filteredNumbers = filterNumbersLargerThanFive(numbers);
console.log('Numbers larger than 5:', filteredNumbers);

// Display max and min numbers
console.log('Max Number:', findMax(numbers));
console.log('Min Number:', findMin(numbers));

// Generate a copy with elements multiplied by 5
const multipliedNumbers = multiplyArrayByFive(numbers);
console.log('Array with elements multiplied by 5:', multipliedNumbers);

// Remove repeated numbers
const uniqueNumbers = removeDuplicates(numbers);
console.log('Array with duplicates removed:', uniqueNumbers);
