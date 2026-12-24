// Q1. Create a function expression that returns a motto

const showMotto = function() {
    return "Code. Learn. Grow.";
};

console.log(showMotto());

// Output: Code. Learn. Grow.


// Q2. Create a function expression that returns the semester

const getSemester = function() {
    return 3;
};

console.log(getSemester());

// Output: 3


// Q3. Call a function expression before its definition

displayMessage();

const displayMessage = function() {
    console.log("Welcome to JavaScript!");
};

// Error: ReferenceError: Cannot access 'displayMessage'
// before initialization.

// Explanation:
// Unlike function declarations, function expressions
// cannot be called before they are initialized.

// When declared using const or let, the variable remains
// in the Temporal Dead Zone (TDZ) until its initialization.
// Therefore, accessing it before initialization causes
// a ReferenceError.