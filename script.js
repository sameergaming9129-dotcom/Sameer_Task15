// dummy array
let numbers = [12, 15, 13, 26, 34, 56, 67, 78];
console.log(numbers);

// function to find maximum number of array

function findMaximum(arr) {
    let max = arr[0];
    for(let i = 1; i < arr.length; i++) {
        if(arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log("Array =",findMaximum(numbers));


// sum of element 
// function to calculate sum of all elements in array
function findSum(arr) {
    let sum = 0;
    for(let i = 0; i < arr.length; i++) {
        sum += arr[i];

    }
    return sum;
}

console.log("Sum of all element of array is ", findSum(numbers));


// make java script program to count odd element in array
function countOddNumbers(arr) {
    let count = 0;
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] % 2 !== 0) {
            count++
        }
    }
    return count;
}
console.log("Odd numbers in this arr is ",countOddNumbers(numbers));