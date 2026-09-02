// Multiple conditions

let age = 26;
// if age > 18 then Goa trip
//  if age > 25; then allowed to drink

// let will_shikha_enjoy = age > 18 ? true : false;

let will_shikha_enjoy = age > 18 ? age > 25 ? "Drink" : "No" : false;
console.log(will_shikha_enjoy);
console.log(`Shikha will be able to ${will_shikha_enjoy}`);

// Example 1:
let statusCode = 404;
let category = statusCode < 300 ? "Success" : 
                statusCode < 400 ? "Redirect" :
                    statusCode < 500 ? "Client Error" : "Server Error";
console.log(`Status code ${statusCode} is a ${category}`);

// Example2:
let temp = 35;
let feel = (temp >= 40) ? "Very Hot" : 
    (temp >= 30) ? "Hot" :
        (temp >=20) ? "Warm" :
            (temp >= 10) ? "Cool" : "Cold";
console.log("Temperature", temp, "feels", feel);
