// Q1. Calculate total marks of four students

function getTotal(m1, m2, m3) {
    return m1 + m2 + m3;
}

console.log("Student 1: " + getTotal(85, 90, 78));
console.log("Student 2: " + getTotal(75, 82, 88));
console.log("Student 3: " + getTotal(92, 95, 89));
console.log("Student 4: " + getTotal(65, 72, 80));

// Output:
// Student 1: 253
// Student 2: 245
// Student 3: 276
// Student 4: 217


// Q2. Calculate simple interest

function calculateSimpleInterest(principal, rate, time) {
    return (principal * rate * time) / 100;
}

console.log(calculateSimpleInterest(10000, 5, 2));
console.log(calculateSimpleInterest(20000, 8, 3));

// Output:
// 1000
// 4800


// Q3. Calculate the average without using a function

let m1 = 80;
let m2 = 90;
let m3 = 70;

let average1 = (m1 + m2 + m3) / 3;

console.log("Student 1 Average: " + average1);

let m4 = 75;
let m5 = 85;
let m6 = 95;

let average2 = (m4 + m5 + m6) / 3;

console.log("Student 2 Average: " + average2);


// Q3. Calculate the average using a function

function findAverage(a, b, c) {
    return (a + b + c) / 3;
}

console.log("Student 1 Average: " + findAverage(80, 90, 70));
console.log("Student 2 Average: " + findAverage(75, 85, 95));

// Output of both approaches:
// Student 1 Average: 80
// Student 2 Average: 85

// Theory Questions
// Q4. How do functions help in reducing code repetition? Explain with one real-world example.

// Functions allow us to write a block of code once and reuse it multiple times with different arguments.

// For example, in a school management system, a single function can calculate the total marks of hundreds of students instead of writing separate calculation code for every student.

// Q5. Mention any three advantages of using functions in a program.
// - Code Reusability: Functions allow the same block of code to be executed multiple times without rewriting it.
// - Easy Debugging: Functions divide a program into smaller blocks, making errors easier to identify and fix.
// - Easy Maintenance: Updating a function in one place automatically applies the changes to all its calls.
// Note: Sample marks and financial values have been used for the practical questions. In Q2, the interest rate is an annual percentage, and time is measured in years.