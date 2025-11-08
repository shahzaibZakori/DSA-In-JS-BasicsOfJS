//variable value swapping by three methods

//first method
let a ;
let b;
let c;

a = 10;
b = 20;
console.log(a, b);

c = a;
a = b;
b = c;

console.log(a , b);


// 2nd method

a = 10;
b = 20;

console.log(a, b);


a = a + b;
b = a - b;
a = a - b;

console.log(a, b);


// 3rd method

a = 10;
b = 20;

[a,b] = [b,a]

