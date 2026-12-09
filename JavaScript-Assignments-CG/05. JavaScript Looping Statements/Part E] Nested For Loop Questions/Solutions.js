
// Q1. Right-triangle consecutive number pattern

let number1 = 1;

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row = row + number1 + " ";
        number1++;
    }

    console.log(row.trim());
}


// Q2. Right-triangle repeated number pattern

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row = row + i + " ";
    }

    console.log(row.trim());
}


// Q3. Right-triangle consecutive number pattern

let number3 = 1;

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row = row + number3 + " ";
        number3++;
    }

    console.log(row.trim());
}


// Q4. Hollow square star pattern

let size = 4;

for (let i = 1; i <= size; i++) {
    let row = "";

    for (let j = 1; j <= size; j++) {
        if (i === 1 || i === size || j === 1 || j === size) {
            row = row + "* ";
        } else {
            row = row + "  ";
        }
    }

    console.log(row.trimEnd());
}


// Q5. Alternating # and $ triangle pattern

for (let i = 1; i <= 6; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        if (i % 2 === 0) {
            row = row + "$ ";
        } else {
            row = row + "# ";
        }
    }

    console.log(row.trim());
}


// Q6. Right-triangle alphabet pattern

for (let i = 1; i <= 5; i++) {
    let row = "";

    for (let j = 0; j < i; j++) {
        row = row + String.fromCharCode(65 + j) + " ";
    }

    console.log(row.trim());
}


// Q7. Hollow right-triangle star pattern

let rows7 = 5;

for (let i = 1; i <= rows7; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        if (j === 1 || j === i || i === rows7) {
            row = row + "* ";
        } else {
            row = row + "  ";
        }
    }

    console.log(row.trimEnd());
}


// Q8. Reverse right-angle star pattern

for (let i = 5; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row = row + "*";
    }

    console.log(row);
}


// Q9. Reverse repeated number pattern

for (let i = 5; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row = row + i + " ";
    }

    console.log(row.trim());
}


// Q10. Reverse right-angle number pattern

for (let i = 5; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row = row + j + " ";
    }

    console.log(row.trim());
}


// Q11. Reverse consecutive number pattern

let rows11 = 5;
let number11 = rows11 * (rows11 + 1) / 2;

for (let i = rows11; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        if (number11 < 10) {
            row = row + " ";
        }

        row = row + number11 + " ";
        number11--;
    }

    console.log(row.trimEnd());
}


// Q12. Reverse hollow right-angle star pattern

let rows12 = 5;

for (let i = rows12; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        if (i === rows12 || j === 1 || j === i) {
            row = row + "* ";
        } else {
            row = row + "  ";
        }
    }

    console.log(row.trimEnd());
}


// Q13. Square star pattern with empty main diagonal

for (let i = 1; i <= 5; i++) {
    let row = "";

    for (let j = 1; j <= 5; j++) {
        if (i === j) {
            row = row + "  ";
            continue;
        }

        row = row + "* ";
    }

    console.log(row);
}


// Q14. Multiplication tables with only even products

for (let i = 1; i <= 5; i++) {
    console.log("Table of " + i);

    for (let j = 1; j <= 10; j++) {
        let product = i * j;

        if (product % 2 !== 0) {
            continue;
        }

        console.log(i + " x " + j + " = " + product);
    }

    console.log("");
}


// Q15. Symmetric number palindrome pyramid

let rows15 = 3;

for (let i = 1; i <= rows15; i++) {
    let row = "";

    // Print leading spaces
    for (let j = 1; j <= rows15 - i; j++) {
        row = row + "  ";
    }

    // Print numbers in increasing order
    for (let j = 1; j <= i; j++) {
        row = row + j + " ";
    }

    // Print numbers in decreasing order
    for (let j = i - 1; j >= 1; j--) {
        row = row + j + " ";
    }

    console.log(row.trimEnd());
}
