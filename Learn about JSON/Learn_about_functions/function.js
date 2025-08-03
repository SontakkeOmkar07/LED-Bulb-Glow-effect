//Functions- jab ham js ke undar function banate hai to usko function kehte hai
//denote - "function" - function ke andar jo bhi likhte hai wo function ke body kehlata hai

// function greet(name) {
//     console.log("Hello, " + name + "!");
// }

// greet(name = "Omkar"); // calling the function with an argument

//greet - jab  ham sirf function ka name likhte hai to usko ham reference kehte hai
//greet() - aur uske sath () lagate hai to usko ham call ya execution kehte hai
// name - ye parameter hai jo function ke andar use hota hai
// omkar - ye argument hai jo function ko call karte waqt pass kiya jata hai

//ex-2

// function add(a, b) {
//     return a + b;
//     console.log("Omkar") // isme jab ham a+ b ko return kiya uske bad kuch nahi chalta , jo bhi code karna hai vo return ke pahle kardo// returning the sum of a and b
// }

// const sum = add(5, 10); // calling the function with arguments 5 and 10
// console.log("Sum:", sum); // Output: Sum: 15


// EX-3
//  function loginUserMessage(username= " soham") {

//     if(!username){//isko ham !username - undefined se bhi likh sakte hai
//         console.log("Please enter a username");
//         return; // if username is not provided, exit the function
//     }

//     return `Welcome ${username}!`; // `` -ye jo hai vo bactic kahte hai ye tab use karte hai jab hame long string likhni hai. ${} - ye jab ham `` ke andar likhte hai isme agar ham koi variable/function call karte hai to uski value print hoti hai
//     // using template literals to return a message
//  }
   
// //  const result = loginUserMessage();// agar hamne () ke andar koi value pass hi nahi ki to undefined dikhayega // calling the function with an argument
// const result = loginUserMessage("Omkar"); // calling the function with an argument
//  console.log(result)


//rest operater use kaise hota hai
//denoted ...

// function calculateCartPrice(val1,val2,...num1) {//jab ham fun ke andar val 1, val2 likhte hai to ye normal parameters hote hai jo function ko call karte waqt pass karte hai. aur ...num1 - ye rest operator hai jo baaki ke arguments ko ek array me store kar deta hai
//     return num1
// }
// console.log(first = calculateCartPrice(10, 20, 30, 40, 50,100)); // calling the function with multiple arguments
// // jo function ke andar ...num1 likha hai uska matlab hai ki jitne bhi arguments pass karenge wo sab ek array me store ho jayega yani ki group ban jayega



// EX-4
const user ={
    name: "Omkar",
    age: 25,
    
}
function printUserDetails(anyobject){ // anyobject -ye jo likha hai o ek user object ka dusra name hai matlab user hi hai lekin usko ham anyobject bole hai
    //jab ham anyobject likhenge to usme user object ki sari properties access kar sakte hai
    // anyobject.name - ye user object ki name property ko access karta hai
    console.log(`Name is: ${anyobject.name}, Age is: ${anyobject.age}`); // using template literals to print user details 

}

// printUserDetails(user); // calling the function with an object argument
// agar hame username aur age different name se access karna hai to ham function ke andar parameter ka name change kar sakte hai
// printUserDetails({name: "Soham", age: 30}); // calling


//ham array me bhi same object jaise kar sakte hai alag variable name denge

const myArray = [100, 200, 300, 400, 500];
function printArrayDetails(array) { // array - ye ek parameter hai jo function ke andar use hota hai

     return array[2]
}
console.log(first = printArrayDetails(myArray)); 
console.log(first = printArrayDetails([10, 20, 30, 40, 50]));//aise bhi likh sakte hai// calling the function with an array argument
// jab ham array me kisi function ko call karte hai to usme array ka name den

// jab ham print karte hai tab oriinal array ka name dena hai yani ki myArray



