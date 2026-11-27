//Primitive Data type Number,String,boolean,undefined,bigint,null ,symbol

//number
let num=12;
let num2=23.55;
console.log(num);
console.log(typeof num2);

//String 
let Fname="Ajay";
let Lname="Agwan";
console.log("My name is :"+ Fname ,Lname);

//Boolean
let starteron =false;
let f=false;
console.log(starteron);
console.log(f);

//bigint

let num1=2345678909876543.3456789;
console.log(num1);

//undefined

let a;
const b=12;
console.log(a,b);

//null

let wheather=null
console.log(wheather);
console.log(typeof wheather)// in java script always null is nothing but object whenever we check its types

//symbol it is creating uniqe value

id1=Symbol("id");
id2=Symbol("id");
console.log(id1);
console.log(id2);
console.log(id1==id2);

// Non-Primitive Data Type

let arr=[10,20,30,"Ajyaa",true];
console.log(arr);


//object

let user={
     name:"Ajay",
     age:22,
     category:"general"  
};
console.log(users);
// function in java script we can store in variable 

function add(){
    console.log("this is function");
}
add();

let sum= function f(){
    let num=10;
    let b=20;
    console.log(num+b);
}
sum();