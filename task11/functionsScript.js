// Function to convert each word's first letter to uppercase and the rest to lowercase (Pascal Case)
function toPascalCase(str) {
    return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
}

// Function to find the longest word in a sentence
function findLongestWord(sentence) {
    let words = sentence.split(' ');
    let longestWord = words.reduce((longest, currentWord) => {
        return currentWord.length > longest.length ? currentWord : longest;
    }, "");
    return longestWord;
}

// Function to return a string with its letters in alphabetical order
function alphabetizeString(str) {
    return str.split('').sort().join('');
}

// Function to get the month name from a given date
function getMonthName(dateString) {
    const date = new Date(dateString);
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    return monthNames[date.getMonth()];
}

// Function to generate a random array of 5 unique numbers between 1 and 10
function getRandomArray() {
    let arr = [];
    while (arr.length < 5) {
        let randNum = Math.floor(Math.random() * 10) + 1;
        if (!arr.includes(randNum)) {
            arr.push(randNum);
        }
    }
    return arr;
}

function getTwoNumbersFromUser() {
    let num1, num2;
    do {
        num1 = prompt("Enter the first number:");
        if (num1 === null) return; 
    } while (isNaN(num1) || num1.trim() === "");

    do {
        num2 = prompt("Enter the second number:");
        if (num2 === null) return; 
    } while (isNaN(num2) || num2.trim() === "");

    return [Number(num1), Number(num2)];
}
