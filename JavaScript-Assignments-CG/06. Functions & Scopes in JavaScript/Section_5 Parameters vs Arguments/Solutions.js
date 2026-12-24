// Q1. Function declaration to subtract two numbers

function subtract(a, b) {
    return a - b;
}

console.log(subtract(50, 18));

// Output: 32


// Q2. Function expression to greet a user

const greetUser = function(name) {
    return "Welcome, " + name + "!";
};

console.log(greetUser("Aarav"));

// Output: Welcome, Aarav!


// Q3. Function to calculate the area of a rectangle

function calculateArea(length, breadth) {
    return length * breadth;
}

console.log(calculateArea(12, 5));
console.log(calculateArea(8, 9));

// Output:
// 60
// 72

// Theory questions

// Q4. What is the difference between a parameter and an argument?

// A parameter is a variable declared inside the parentheses of a function definition, whereas an argument is the actual value passed to the function when it is called.

// For example:
// function add(a, b) {
//     return a + b;
// }

// console.log(add(10, 20));


// Here, a and b are parameters, while 10 and 20 are arguments.

// Q5. Can a function have parameters but be called without arguments? What happens in that case?

// Yes, JavaScript allows a function to be called without providing arguments. In this case, the parameters receive the value undefined unless default values are specified.

// For example:
// function greet(name) {
//     return "Hello, " + name;
// }

// console.log(greet());

// // Output: Hello, undefined


// JavaScript does not throw an error simply because arguments are missing. However, missing arguments may produce unexpected results, such as undefined or NaN, depending on the operations performed inside the function.