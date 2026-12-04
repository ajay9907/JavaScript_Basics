let str='madama';
let rev='';

for(let i=str.length-1;i>=0;i--){
    rev+=str.charAt(i);
}
if(str===rev){
console.log("Is Palindrome..!");
}else{
    console.log("is not palindrome...!");
}
