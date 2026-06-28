// Import functions from functionsScript.js

// Convert a string to Pascal Case
let pascalCaseString = toPascalCase('the quick brown fox');
console.log(pascalCaseString); // Output: 'The Quick Brown Fox'

// Find the longest word in a sentence
let longestWord = findLongestWord('Web Development Tutorial');
console.log(longestWord); // Output: 'Development'

// Alphabetize the letters in a string
let alphabetizedString = alphabetizeString('javascript');
console.log(alphabetizedString); // Output: 'aacijprstv'

// Get the month name from a date string
let monthName = getMonthName('2024-08-1');
console.log(monthName); 
// Generate a random array of 5 unique numbers between 1 and 10
let randomArray = getRandomArray();
console.log(randomArray); // Output: [random numbers]

// Get two numbers from the user and display them
let userNumbers = getTwoNumbersFromUser();
console.log(`The numbers entered are: ${userNumbers[0]} and ${userNumbers[1]}`);
