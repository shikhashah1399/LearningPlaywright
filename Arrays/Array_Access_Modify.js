let status = ["Pending", "In Progress", "Completed"];
status[1] = "In Review"; // Modify the element at index 1
console.log(status); // ["Pending", "In Review", "Completed"]   

// find the index of an element in the array
const index = status.indexOf("Completed");
console.log(index); // 2    

// find() method can be used to find the first element in the array that satisfies a provided testing function
const foundStatus = status.find((s) => s.startsWith("In"));
console.log(foundStatus); // "In Review"

// for loop can be used to iterate over the elements of an array
for (let i = 0; i < status.length; i++) {
    console.log(status[i]);
}

// if statement can be used to check if an element exists in the array 
if (status.includes("Pending")) {
    console.log("There are pending tasks.");
}

// findIndex() method can be used to find the index of the first element in the array that satisfies a provided testing function
const foundIndex = status.findIndex((s) => s.startsWith("In"));
console.log(foundIndex); // 1   

// findLastIndex() method can be used to find the index of the last element in the array that satisfies a provided testing function
const foundLastIndex = status.findLastIndex((s) => s.startsWith("In"));
console.log(foundLastIndex); // 1

// forEach() method can be used to execute a provided function once for each array element
status.forEach((s) => console.log(s));