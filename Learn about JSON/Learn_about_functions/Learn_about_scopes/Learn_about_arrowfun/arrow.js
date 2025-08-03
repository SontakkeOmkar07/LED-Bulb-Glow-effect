//arrow function matlab kuch nahi hai.
//normal func- function print(){}. ab arrow function kya hai-kuch nahi function keyword ko hataye aur () ke bad => lagaye khatam

// const addtwo = (num1,num2) => {
//     return num1 + num2;
// }
// console.log(addtwo(10,20)); // Output: 30

// //agar hame {} use karenge to return keyword likhna hi padega 
// // {} ye use nahi karenge to return keyword likhne ki jarurat nahi hai .niche diya hai code o sahi rahega
// const addthree = (num1,num2) => (num1 + num2) //isme hamne {} hataya aur return keyword bhi nahi likha aur jo return karna hai usko () ke andar likha

// console.log(addthree(10,20)); // Output: 30

// //ab agar hame 1 obect jo hai usko return karna hai to hame () ke andar likhna padega

// const chai = () => ({username: "Omkar", age: 25}); //isme hamne () ke andar likha hai aur return keyword nahi likha hai
// console.log(chai()); // Output: { username: 'Omkar', age: 25
    

//aur 1 chij ye hai ki agar hamne this keyword use kiya hai to arrow function me this keyword ka use nahi hota hai . isiliye agar hame this keyword use karna hai to normal function hi use karna padega

//EX-1
// const user = {
//     name: "Omkar",
//     age: 25,
//     printDetails: function() {
//         console.log(this)// jab ham ye this likhte hai to ye user object ko refer karta hai yani ki user object ki properties ko access kar sakte hai
//    }
// };

// console.log(this) // jab ham ye {} ke bahar likhte hai to ye global object ko refer karta hai .yani ki window object ko refer karta hai -browser me