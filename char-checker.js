const readlineSync = require("readline-sync");

// Step 1: Get user input (word or phrase)
let userInput = readlineSync.question("Enter a word or phrase: ");

// Step 2: Ask for index position
let index = readlineSync.question("Enter an index number: ");

// Convert input to number (important because input is a string)
index = Number(index);

// Step 3: Get character at that index using bracket notation
let character = userInput[index];

// Step 4: Display result
console.log("The character at index " + index + " is: " + character);

/*  Enter a word or phrase: good morning
Enter an index number: 5
The character at index 5 is: m */