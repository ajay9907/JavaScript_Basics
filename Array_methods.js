// let arr=['Ajay',67,88,9,22,'Traders',23];
// arr[2]='Sakshi';
// console.log(typeof arr);//array in javascript return an object.
// // console.log(arr.toSorted());

// let arr=["Javascript is backend Language...! ",89,65,'A'];

// let arr=['a','A',44,76,'~',43,'-','Ajay'];
// console.log(arr.length);
// console.log(arr[2]);
// console.log(arr.filter());



// console.log(arr.reverse());
// console.log(arr.sort());

// console.log(arr.fill(12));

//Q.Print All elements using for loop
// Q.Total sum of array...
// let numbers = [10, 20, 30, 40, 50];
// let sum=0;
// for(let i=0;i<numbers.length;i++){
//     sum+=numbers.at(i);
// }
// console.log("Total sum of array:"+sum);

//find the largest number

let num=[21,31,43,655,43,23,76,54,32];
let large=num[0];

for(let i=0;i<num.length;i++){
    if(num[i]>large){
    large=num[i];
}    
}
console.log("Large Elements :"+large);

//smallest number in the same array

let a=[332,43,21,44,3,21,344,32,34,32,4,5,55,7,-8,0];
let small=a[0];
for(let i=0;i<i.length;i++){
if(a[i]<small){
small=a[i];
}
}
console.log("Small number in array:"+small);



