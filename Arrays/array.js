let fruit = [];
const browser = ["Chrome", "Firefox", "Safari", "Edge", "Opera"];
console.log(browser[0]); // Chrome
console.log(browser.at(-1)); // Opera
// Negative index is not supported in all browsers, so use at() instead
console.log(browser.length); // 5
console.log(fruit.length); // 0

// Add elements to the end of the array
fruit.push("Apple");
fruit.push("Banana", "Orange");
console.log(fruit); // ["Apple", "Banana", "Orange"]

// Remove the last element from the array
const lastFruit = fruit.pop();
console.log(lastFruit); // Orange
console.log(fruit); // ["Apple", "Banana"]

// Add elements to the beginning of the array
fruit.unshift("Mango");
console.log(fruit); // ["Mango", "Apple", "Banana"]

// Remove the first element from the array
const firstFruit = fruit.shift();
console.log(firstFruit); // Mango
console.log(fruit); // ["Apple", "Banana"]

// Find the index of an element in the array
const index = fruit.indexOf("Banana");
console.log(index); // 1

// splice() method can be used to add or remove elements from an array at a specific index
fruit.splice(1, 1); // Remove the element at index 1 (Banana)   
console.log(fruit); // ["Apple"]

// Add elements at a specific index
fruit.splice(1, 0, "Grapes", "Pineapple"); // Add Grapes and Pineapple at index 1
console.log(fruit); // ["Apple", "Grapes", "Pineapple"]

// slice() method can be used to create a new array by extracting a portion of an existing array
const newFruit = fruit.slice(1, 3);
console.log(newFruit); // ["Grapes", "Pineapple"]

// reverse() method can be used to reverse the order of elements in an array
fruit.reverse();
console.log(fruit); // ["Pineapple", "Grapes", "Apple"]

// sort() method can be used to sort the elements of an array
fruit.sort();
console.log(fruit); // ["Apple", "Grapes", "Pineapple"]