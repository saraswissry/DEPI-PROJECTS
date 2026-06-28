
// Function to sort an array in ascending and descending order
function sortAndPrintArray(arr) {
    const ascending = [...arr].sort((a, b) => a - b);
    const descending = [...arr].sort((a, b) => b - a);

    console.table({ Ascending: [0], Descending: [0] });
}
// Function to filter numbers larger than 5
function filterNumbersLargerThanFive(arr) {
    return arr.filter(num => num > 5);
}
// Function to find the maximum number in an array
function findMax(arr) {
    let max = arr[0];
    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}

// Function to find the minimum number in an array
function findMin(arr) {
    let min = arr[0];
    for (let num of arr) {
        if (num < min) {
            min = num;
        }
    }
    return min;
}
// Function to generate a copy of the array with elements multiplied by 5
function multiplyArrayByFive(arr) {
    return Array.from(arr, num => num * 5);
}
// Function to remove repeated numbers from the array
function removeDuplicates(arr) {
    return [...new Set(arr)];
}
