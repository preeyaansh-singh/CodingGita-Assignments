// Q1. Create a function declaration and call it four times

function greetStudent() {
    return "All the best for your coding journey!";
}

console.log(greetStudent());
console.log(greetStudent());
console.log(greetStudent());
console.log(greetStudent());


// Q2. Create a function expression and store its returned value

const todayFocus = function() {
    return "Focus on functions today";
};

let focus = todayFocus();

console.log(focus);

// Output: Focus on functions today


// Q3. Create a function declaration and a function expression

// Function Declaration

function greet() {
    return "Welcome to JavaScript!";
}

// Function Expression

const motivate = function() {
    return "Keep learning and keep coding!";
};

// Call each function twice

console.log(greet());
console.log(greet());
console.log(motivate());
console.log(motivate());

// Output:
// Welcome to JavaScript!
// Welcome to JavaScript!
// Keep learning and keep coding!
// Keep learning and keep coding!