
// Q1. Counting Numbers

for (let i = 1; i <= 15; i++) {
    console.log(i);
}


// Q2. Even Numbers

for (let i = 2; i <= 40; i += 2) {
    console.log(i);
}


// Q3. Odd Numbers

for (let i = 1; i <= 35; i += 2) {
    console.log(i);
}


// Q4. Saving Money

let totalSavings = 0;

for (let day = 1; day <= 10; day++) {
    totalSavings = totalSavings + day * 10;
}

console.log("Total savings after 10 days: ₹" + totalSavings);


// Q5. Multiplication Table

let number = 12;

for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + number * i);
}


// Q6. Daily Water Intake

let totalGlasses = 0;

for (let day = 1; day <= 7; day++) {
    totalGlasses = totalGlasses + 3;
    console.log("Day " + day + ": " + totalGlasses + " glasses");
}


// Q7. Shopping Calculation

let chocolatePrice = 15;

for (let i = 1; i <= 10; i++) {
    let totalCost = i * chocolatePrice;

    if (i === 1) {
        console.log(i + " chocolate = ₹" + totalCost);
    } else {
        console.log(i + " chocolates = ₹" + totalCost);
    }
}


// Q8. Sum of Even Numbers

let sum = 0;

for (let i = 2; i <= 30; i += 2) {
    sum = sum + i;
}

console.log("Sum of even numbers: " + sum);


// Q9. Weekly Exercise

for (let day = 1; day <= 7; day++) {
    let pushUps = day * 5;

    console.log("Day " + day + ": " + pushUps + " push-ups");
}


// Q10. Movie Tickets

let ticketPrice = 150;

for (let people = 1; people <= 8; people++) {
    let totalCost = people * ticketPrice;

    if (people === 1) {
        console.log(people + " person: ₹" + totalCost);
    } else {
        console.log(people + " people: ₹" + totalCost);
    }
}
