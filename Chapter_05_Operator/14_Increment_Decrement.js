// Pre Increment --> ++a; Increment first and then new value will be given
// Post Increment --> a++; increment after and then old value will be given to expression
// basically, in post increment -- old value is assigned first to new variable, but old variable's value is increased.

// let a = 10;
// a = a + 1;
// console.log(a);

let a = 10;
let b = ++a;
console.log(b);

let c = 10;
let d = c++;
console.log(d);
console.log(c);

// Example1:
let x = 20;
console.log(++x + x);
console.log(x);

// Example2:
let a1 = 10;
console.log(++a1 + a1 + a1++);
console.log(a1);

// Example3:
let i = 1;
let result = i++ + ++i;
console.log(result, i);

// Example4:
let j = 100;
console.log(j++ + ++j + j++ + ++j);
console.log(j);

// Example5:
let k = 37;
console.log(--k + k--);
console.log(k);

// Example6:
let h = 5;
console.log(k-- - --k);

// Example7:
let f = 1;
let r = f++ > 1 ? f++ : ++f;
console.log(r, f);