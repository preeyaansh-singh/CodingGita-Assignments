
// Q1. Print numbers from 10 down to 1

let i = 10;

do {
    console.log(i);
    i--;
} while (i >= 1);


// Q2. Print even numbers between 1 and 20

let even = 2;

do {
    console.log(even);
    even += 2;
} while (even <= 20);


// Q3. Sum of first n natural numbers

let n = 5;
let count = 1;
let sum = 0;

if (n > 0) {
    do {
        sum = sum + count;
        count++;
    } while (count <= n);
}

console.log("Sum of Natural Numbers: " + sum);


// Q4. Calculate the product of all digits

let number = 234;
let product = 1;

do {
    let digit = number % 10;
    product = product * digit;
    number = Math.floor(number / 10);
} while (number > 0);

console.log("Product of Digits: " + product);


// Q5. Find the first digit of a number

let num = 58372;
let firstDigit = num;

do {
    if (firstDigit >= 10) {
        firstDigit = Math.floor(firstDigit / 10);
    }
} while (firstDigit >= 10);

console.log("First Digit: " + firstDigit);


// Q6. Calculate the power of a number

let base = 3;
let exponent = 4;
let power = 1;
let counter = 1;

if (exponent > 0) {
    do {
        power = power * base;
        counter++;
    } while (counter <= exponent);
}

console.log("Power: " + power);


// Q7. Print numbers divisible by 4 but not by 8

let value = 1;

do {
    if (value % 4 === 0 && value % 8 !== 0) {
        console.log(value);
    }

    value++;
} while (value <= 100);


// Q8. Check whether a number is a palindrome

let originalNumber = 1221;
let remaining = originalNumber;
let reversed = 0;

do {
    let digit = remaining % 10;
    reversed = reversed * 10 + digit;
    remaining = Math.floor(remaining / 10);
} while (remaining > 0);

if (originalNumber === reversed) {
    console.log("Palindrome Number");
} else {
    console.log("Not a Palindrome Number");
}


// Q9. Find the Greatest Common Divisor (GCD)

let a = 48;
let b = 18;

do {
    let remainder = a % b;
    a = b;
    b = remainder;
} while (b !== 0);

console.log("GCD: " + a);


// Q10. Convert decimal to binary

let decimal = 13;
let binary = "";

do {
    let remainder = decimal % 2;
    binary = remainder + binary;
    decimal = Math.floor(decimal / 2);
} while (decimal > 0);

console.log("Binary Representation: " + binary);
