
// Q1. Find the first occurrence of 7 in an array

let numbers = [2, 4, 9, 7, 3, 7, 8];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 7) {
        console.log("Found 7 at index: " + i);
        break;
    }
}


// Q2. Password checker with maximum 5 attempts

let correctPassword = "admin123";
let accessGranted = false;

for (let i = 1; i <= 5; i++) {
    let password = prompt("Enter your password:");

    if (password === correctPassword) {
        console.log("Access granted");
        accessGranted = true;
        break;
    } else {
        console.log("Incorrect Password");
    }
}

if (accessGranted === false) {
    console.log("Account locked");
}


// Q3. Add numbers until the sum exceeds 100

let sum = 0;

for (let i = 1; ; i++) {
    sum = sum + i;

    if (sum > 100) {
        console.log("Last Number Added: " + i);
        console.log("Total Sum: " + sum);
        break;
    }
}


// Q4. Find the first name starting with S

let names = ["Rahul", "Aman", "Shivam", "Rohan", "Sahil"];

for (let i = 0; i < names.length; i++) {
    if (names[i][0] === "S") {
        console.log(names[i]);
        break;
    }
}


// Q5. Stop when a perfect square greater than 20 is found

for (let i = 1; i <= 50; i++) {
    if (i > 20 && Math.sqrt(i) % 1 === 0) {
        break;
    }

    console.log(i);
}
