// while loop
// The while loop executes a block of code as long as a specified condition is true.

// ICU
// I = Inititalisation; often done before the loop starts
// C = Condition
// U = Update

// let j = 0; // Initialisation
// while (j < 10) { // Condition
//     console.log(j);
//     j++; // Update
// }

// let k = 0; // Initialisation
// for (; k < 10;) { // Condition
//     console.log(k);
//     k++; // Update
// }

// same as above, but using a for loop without the initialisation and update expressions.


let age = 7;
while (true) {
    if (age > 10) {
        break; // Exit the loop if the condition is 
        {
            console.log(age);
            age++;
        }
    }
}
// This loop will run indefinitely until the age is greater than 10, at which point it will break out of the loop.