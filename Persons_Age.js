// Calculate a perso's age using their birth year and the current year.

let birthYear=2006;
let birthMonth=6;
let birthDate=29;

let today=new Date();

let age=today.getFullYear()-birthYear;

if(today.getMonth()<birthMonth || (today.getMonth()===birthMonth && today.getDate()<birthDate)){
age--;
}
console.log("Your age is ",age);