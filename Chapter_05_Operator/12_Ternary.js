// Ternary operator
// codition, either this or either that
// kind of like if else


let age = 20;
let will_shikha_go_to_goa = age > 18 ? "Yes" : "No";
console.log(will_shikha_go_to_goa);

// condition ? value (if true) : value (if false)


// Example1

let actualStatusCode = 200;
let expectedStatusCode = 200;
let testResult = actualStatusCode === expectedStatusCode ? "Pass" : "Fail";
console.log(testResult);

// Example2: Boolean value

let x = true;
let y = x ? "ABC" : "XYZ";
console.log(y);

// Example3:
let responseTime = 850;
let sla = 1000;
let slaStatus = responseTime <= sla ? "Within SLA" : "SLA Breached";
console.log(`Response Time: ${responseTime} is ${slaStatus}`)

