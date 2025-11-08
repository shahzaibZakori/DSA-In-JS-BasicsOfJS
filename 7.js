// operators
// '/' gives quotient in decimal form
// '%' gives remainder in float form

let a =  899948529034802;
let sum = 0  ;

for(const digit of a.toString()){
     sum += Number(digit);
}

console.log(sum);
