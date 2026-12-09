// Create a function greet() that prints "Welcome to JavaScript".

function greet(){
    console.log("Welcome Javascript...!");
}
greet();

//Create a function that accepts two numbers and prints their addition.

function add(num1,num2){
return num1+num2;
}
console.log(add(10,20));


// Create a function calculateSquare() that accepts a number and returns its square.
function calculateSquare( a){
return a*a;
}
console.log(calculateSquare(6));

// Create a function that accepts a number and checks whether it is even or odd.

function evenOdd(num){
if(num%2==0){
console.log("Number is Even...!");
}else{
    console.log("Number is Odd...!");
}
}
evenOdd(5);

// Create a function that accepts three numbers and returns the largest number.

function largeNo(x,y,z){
    if(x>y&&x>z){
        return x;
     }else if(y>x&& z<y){
        return y;
     }else{
       return z;
    }
}
console.log(largeNo(25,200,12));
