
// Q1. Numbers divisible by 3 but not by 9

for (let i = 50; i >= 1; i--) {
    if (i % 3 === 0 && i % 9 !== 0) {
        console.log(i);
    }
}


// Q2. Calculate the product of all odd digits

let number = 4729;
let product = 1;
let foundOdd = false;

for (let i = number; i > 0; i = Math.floor(i / 10)) {
    let digit = i % 10;

    if (digit % 2 !== 0) {
        product = product * digit;
        foundOdd = true;
    }
}

if (foundOdd) {
    console.log("Product of Odd Digits: " + product);
} else {
    console.log("No Odd Digits Found");
}


// Q3. Print consonants in reverse order

let str = "Programming";
let consonants = "";

for (let i = str.length - 1; i >= 0; i--) {
    let ch = str[i].toLowerCase();

    if (ch !== "a" && ch !== "e" && ch !== "i" &&
        ch !== "o" && ch !== "u") {
        consonants = consonants + str[i];
    }
}

console.log("Reversed Consonants: " + consonants);


// Q4. Print the first 15 Fibonacci numbers in reverse order

let fibonacci = [0, 1];

// First generate the Fibonacci numbers

for (let i = 2; i < 15; i++) {
    fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
}

// Now print them in reverse order

for (let i = fibonacci.length - 1; i >= 0; i--) {
    console.log(fibonacci[i]);
}


// Q5. Check palindrome without converting to a string

let num = 12321;
let divisor = 1;
let isPalindrome = true;

// Find the place value of the first digit

for (let i = num; i >= 10; i = Math.floor(i / 10)) {
    divisor = divisor * 10;
}

let remaining = num;

// Compare the first and last digits

for (let i = divisor; i >= 10; i = Math.floor(i / 100)) {
    let firstDigit = Math.floor(remaining / i);
    let lastDigit = remaining % 10;

    if (firstDigit !== lastDigit) {
        isPalindrome = false;
        break;
    }

    // Remove the first and last digits
    remaining = Math.floor((remaining % i) / 10);
}

if (isPalindrome) {
    console.log("Palindrome Number");
} else {
    console.log("Not a Palindrome Number");
}


// Q6. Find the largest number less than 50

let numbers = [12, 45, 7, 23, 56, 89, 34];
let largest = null;

for (let i = numbers.length - 1; i >= 0; i--) {
    if (numbers[i] < 50) {
        if (largest === null || numbers[i] > largest) {
            largest = numbers[i];
        }
    }
}

if (largest === null) {
    console.log("No Number Less Than 50");
} else {
    console.log("Largest Number Below 50: " + largest);
}


// Q7. Count days with temperatures below 30°C

let temperatures = [32, 28, 41, 19, 35, 27, 38];
let coldDays = 0;

for (let i = temperatures.length - 1; i >= 0; i--) {
    if (temperatures[i] < 30) {
        coldDays++;
    }
}

console.log("Cold Days: " + coldDays);


// Q8. Convert decimal to binary in reverse order

let decimal = 13;
let reversedBinary = "";

for (let i = decimal; i > 0; i = Math.floor(i / 2)) {
    let remainder = i % 2;
    reversedBinary = reversedBinary + remainder;
}

if (decimal === 0) {
    reversedBinary = "0";
}

console.log("Reversed Binary: " + reversedBinary);


// Q9. Find the first score greater than 80 from the end

let scores = [90, 85, 70, 95, 60, 88, 75];

for (let i = scores.length - 1; i >= 0; i--) {
    if (scores[i] > 80) {
        console.log("Score: " + scores[i]);
        console.log("Index: " + i);
        break;
    }
}


// Q10. Print numbers from 40 to 1, skipping perfect squares

for (let i = 40; i >= 1; i--) {
    if (Math.sqrt(i) % 1 === 0) {
        continue;
    }

    console.log(i);
}
