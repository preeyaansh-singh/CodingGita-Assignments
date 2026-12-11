// Q1. Create a function that returns the course name

function displayCourse() {
    return "JavaScript Fundamentals";
}

console.log(displayCourse());


// Q2. Store the returned value in a variable and print it

function getStudentStatus() {
    return "Active Learner";
}

let status = getStudentStatus();

console.log(status);


// Q3. Call a function before its definition

greet();

function greet() {
    console.log("Hello, Student!");
}

// Output: Hello, Student!

// Explanation:
// The function executes successfully even though it is called
// before its declaration because of JavaScript hoisting.
// Hoisting makes function declarations available before
// the code begins executing.