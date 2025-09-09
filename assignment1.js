// Assignment 1 - JavaScript Basics

// =========================
// Q1: Print entered number
// =========================
let num1 = 5;
console.log("Q1 Output:", num1);

// =========================
// Q2: Divisible by 3 and 4
// =========================
let num2 = 12;
if (num2 % 3 === 0 && num2 % 4 === 0) {
  console.log("Q2 Output: Yes");
} else {
  console.log("Q2 Output: No");
}

// =========================
// Q3: Max of 2 numbers
// =========================
let a = 10,
  b = 7;
if (a > b) {
  console.log("Q3 Output:", a);
} else {
  console.log("Q3 Output:", b);
}

// =========================
// Q4: Positive or Negative
// =========================
let num4 = -5;
if (num4 < 0) {
  console.log("Q4 Output: Negative");
} else {
  console.log("Q4 Output: Positive");
}

// =========================
// Q5: Max and Min of 3 numbers
// =========================
let x = 7,
  y = 8,
  z = 5;
let max = x,
  min = x;

if (y > max) max = y;
if (z > max) max = z;
if (y < min) min = y;
if (z < min) min = z;

console.log("Q5 Max:", max);
console.log("Q5 Min:", min);

// =========================
// Q6: Even or Odd
// =========================
let num6 = 7;
if (num6 % 2 === 0) {
  console.log("Q6 Output: Even");
} else {
  console.log("Q6 Output: Odd");
}

// =========================
// Q7: Vowel or Consonant
// =========================
let char = "O";
char = char.toLowerCase();
if (
  char === "a" ||
  char === "e" ||
  char === "i" ||
  char === "o" ||
  char === "u"
) {
  console.log("Q7 Output: Vowel");
} else {
  console.log("Q7 Output: Consonant");
}

// =========================
// Q8: Print numbers 1 to N
// =========================
let num8 = 5;
let result8 = "";
for (let i = 1; i <= num8; i++) {
  result8 += i + " ";
}
console.log("Q8 Output:", result8);

// =========================
// Q9: Multiplication table up to 12
// =========================
let num9 = 5;
let result9 = "";
for (let i = 1; i <= 12; i++) {
  result9 += num9 * i + " ";
}
console.log("Q9 Output:", result9);

// =========================
// Q10: Print even numbers 1 to N
// =========================
let num10 = 15;
let result10 = "";
for (let i = 2; i <= num10; i += 2) {
  result10 += i + " ";
}
console.log("Q10 Output:", result10);

// =========================
// Q11: Power without Math.pow
// =========================
let base = 4,
  exponent = 3;
let power = 1;
for (let i = 0; i < exponent; i++) {
  power *= base;
}
console.log("Q11 Output:", power);

// =========================
// Q12: Total, Average, Percentage
// =========================
let marks = [95, 76, 58, 90, 89];
let total = 0;
for (let i = 0; i < marks.length; i++) {
  total += marks[i];
}
let average = total / marks.length;
let percentage = (total / (marks.length * 100)) * 100;
console.log("Q12 Total:", total);
console.log("Q12 Average:", average);
console.log("Q12 Percentage:", percentage);

// =========================
// Q13: Days in Month
// =========================
let month = 2;
if (
  month === 1 ||
  month === 3 ||
  month === 5 ||
  month === 7 ||
  month === 8 ||
  month === 10 ||
  month === 12
) {
  console.log("Q13 Output: 31 days");
} else if (month === 4 || month === 6 || month === 9 || month === 11) {
  console.log("Q13 Output: 30 days");
} else if (month === 2) {
  console.log("Q13 Output: 28 or 29 days");
} else {
  console.log("Q13 Output: Invalid month");
}

// =========================
// Q14: Grade from percentage
// =========================
let perc = 87;
if (perc >= 90) console.log("Q14 Output: Grade A");
else if (perc >= 80) console.log("Q14 Output: Grade B");
else if (perc >= 70) console.log("Q14 Output: Grade C");
else if (perc >= 60) console.log("Q14 Output: Grade D");
else if (perc >= 40) console.log("Q14 Output: Grade E");
else console.log("Q14 Output: Grade F");

// =========================
// Q15-Q20 Using Switch
// =========================

// Q15: Days in month (switch)
let month2 = 4;
switch (month2) {
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12:
    console.log("Q15 Output: 31 days");
    break;
  case 4:
  case 6:
  case 9:
  case 11:
    console.log("Q15 Output: 30 days");
    break;
  case 2:
    console.log("Q15 Output: 28 or 29 days");
    break;
  default:
    console.log("Q15 Output: Invalid month");
}

// Q16: Vowel or consonant (switch)
let ch = "e";
switch (ch.toLowerCase()) {
  case "a":
  case "e":
  case "i":
  case "o":
  case "u":
    console.log("Q16 Output: Vowel");
    break;
  default:
    console.log("Q16 Output: Consonant");
}

// Q17: Max between two numbers (switch trick)
let n1 = 10,
  n2 = 20;
switch (true) {
  case n1 > n2:
    console.log("Q17 Output:", n1);
    break;
  default:
    console.log("Q17 Output:", n2);
}

// Q18: Even or Odd
let n3 = 9;
switch (n3 % 2) {
  case 0:
    console.log("Q18 Output: Even");
    break;
  default:
    console.log("Q18 Output: Odd");
}

// Q19: Positive / Negative / Zero
let n4 = 0;
switch (true) {
  case n4 > 0:
    console.log("Q19 Output: Positive");
    break;
  case n4 < 0:
    console.log("Q19 Output: Negative");
    break;
  default:
    console.log("Q19 Output: Zero");
}

// Q20: Simple Calculator
let n5 = 8,
  n6 = 4;
let operator = "/";
switch (operator) {
  case "+":
    console.log("Q20 Output:", n5 + n6);
    break;
  case "-":
    console.log("Q20 Output:", n5 - n6);
    break;
  case "*":
    console.log("Q20 Output:", n5 * n6);
    break;
  case "/":
    console.log("Q20 Output:", n5 / n6);
    break;
  default:
    console.log("Q20 Output: Invalid operator");
}
