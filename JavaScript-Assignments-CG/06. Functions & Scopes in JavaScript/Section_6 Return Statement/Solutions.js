// Q1. Function to calculate the square of a number

function squareOfNumber(n) {
    return n * n;
}

console.log(squareOfNumber(9));

// Output: 81


// Q2. Function to check whether a person is an adult

function isAdult(age) {
    if (age >= 18) {
        return true;
    } else {
        return false;
    }
}

console.log(isAdult(17));
console.log(isAdult(20));

// Output:
// false
// true


// Q3. Function to return the full name

function getFullName(firstName, lastName) {
    return firstName + " " + lastName;
}

console.log(getFullName("Rohit", "Sharma"));

// Output: Rohit Sharma

// Theory Questions
// Q4. What does a function return if there is no return statement inside it?

// In JavaScript, a function without a return statement automatically returns undefined after completing its execution.

// Q5. Why do we use the return statement in a function instead of just using console.log() inside the function?

// The return statement sends a value back to the caller, allowing us to store, reuse, or perform further operations on it. In contrast, console.log() only displays a value in the console without returning that value to the caller.