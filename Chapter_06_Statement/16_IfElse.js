let age = 20;
if (age > 18) {
    console.log("Go Goa");
} else {
    console.log("Not Goa");
}

let age1 = 27;
if (age > 18) {
    console.log("Go Goa");
    if (age > 30) {
        console.log("Drinks allowed");
    }
    else {
        console.log("No drinks");
    }
} else {
    console.log("No Goa & No Drink");
}

// ----------------
// Mulitple conditions -- else if

let score = 78;

if (score >= 90) {
    console.log("Grade A - Excellent");
}
else if (score >= 80 && score < 90) {
    console.log("Grade B - Good");
}
else if (score >= 70 && score < 80) {
    console.log("Grade C - Average");
}
else if (score >= 60 && score < 70) {
    console.log("Grade D - Can do Better");
}
else if (score >= 50 && score < 60) {
    console.log("Grade E - Call your Parents!");
} else {
    console.log("You have Failed!!!");
}