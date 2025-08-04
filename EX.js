// ===== HOMEWORK ASSIGNMENT =====
// Grade Calculator for 5 Subjects

console.log("=== Homework: Grade Calculator ===");

// TODO: Step 1 - Declare an array with 5 subject marks

let marks = [95,95,95,95,95];

// TODO: Step 2 - Loop through the array to compute the total
let total = 0;
for (let i = 0  ; i < 5 ; i++){
    total += marks[i];
}

// TODO: Step 3 - Calculate average from the total

let ave= total / 5;

// TODO: Step 4 - Use if-else to print the overall grade
if (total >= 90){
    console.log("Grade: A ");
} else if (total >= 80 ){
    console.log("Grade: B");
} else if (total >= 70){
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}
// Grade rules: A (90+), B (80–89), C (70–79), F (<70)
