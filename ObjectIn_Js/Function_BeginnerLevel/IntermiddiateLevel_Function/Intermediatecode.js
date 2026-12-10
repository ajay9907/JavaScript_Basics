// Q6. Convert a normal function into an arrow function.
// function multiply(a, b) {
//     return a * b;
// }

let multiply=(a,b)=>{
return a*b;
}
// console.log(multiply(10,5));

// Create a function expression that calculates the area of a rectangle.

let calculates=function(length,width){
return length*width;
}
console.log("Area of rectangle is :"+calculates(10,5));

// Create an arrow function that checks whether a number is:
// - Positive
// - Negative
// - Zero

let checkNumber=(num)=>{
    if(num>0){
return "Positive number";
    }else if(num<0){
        return "negative ";

    }else{
        return "zero";
    }
}
console.log(checkNumber(0));

// Create a function using the Rest operator that calculates the sum of any number of arguments.

function calSum(...numbers){
let sum=0;
for(let n of numbers){
sum+=n;
}
console.log(sum);
}
calSum(20,32,45,32,12,75);

// Create a recursive function to calculate the factorial of a number.
function factorial(num){
    if(num===1){
return 1;

}
return num*factorial(num-1);
    }
    console.log(factorial(4));

