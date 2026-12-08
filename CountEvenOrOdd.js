let num=[4,43,56,32,1,54,76,54,32,11,24];
let even=0;
let odd=0;
for(let i=0;i<num.length;i++){

if(num[i]%2==0){
    even++;
}else{
    odd++;
}
}
console.log("Even number:"+even);
    console.log("Odd Number:"+odd);


    //Reverse an array without using array methods
let arr=[32.32,443,23,43,89,76,34,676,54,1];
let rev=[];
    for(let i=arr.length;i>0;i--){
rev.push(arr[i])  
  }
    console.log("reverse number:"+rev);

