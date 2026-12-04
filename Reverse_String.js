// Write a program to reverse a string without using reverse().

let str="Ajyaa";
let rev="";

for(let i=str.length-1;i>0;i--){
rev+=str.charAt(i);
}
console.log("Reverse String:"+rev);

