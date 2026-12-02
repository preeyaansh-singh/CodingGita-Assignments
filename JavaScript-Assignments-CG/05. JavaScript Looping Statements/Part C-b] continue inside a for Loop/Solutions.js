
// Q1. Print numbers from 1 to 30, skipping multiples of 4

for (let i = 1; i <= 30; i++) {
    if (i % 4 === 0) {
        continue;
    }

    console.log(i);
}


// Q2. Calculate the sum of only positive numbers

let numbers = [10, -5, 20, -8, 15, -3, 0];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] <= 0) {
        continue;
    }

    sum = sum + numbers[i];
}

console.log("Sum of Positive Numbers: " + sum);


// Q3. Print every character except spaces

let str = "Hello World";

for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") {
        continue;
    }

    console.log(str[i]);
}


// Q4. Multiplication table of 6, skipping products divisible by 5

let number = 6;

for (let i = 1; i <= 12; i++) {
    let product = number * i;

    if (product % 5 === 0) {
        continue;
    }

    console.log(number + " x " + i + " = " + product);
}


// Q5. Print ages of people eligible to vote

let ages = [12, 18, 25, 15, 30, 17, 22];

for (let i = 0; i < ages.length; i++) {
    if (ages[i] < 18) {
        continue;
    }

    console.log(ages[i]);
}
