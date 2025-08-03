//iife - Immediately Invoked Function Expression
// IIFE is a function that is executed immediately after it is defined.

//1>() 2>() - 1> () - ye 1 function hai jo immediately invoke hota hai yani ki turant execute hota hai. 2> () - ye 1> function hi hai lekin ye ham execute karte hai yani ki call karte hai.


// IIFE is a function that is executed immediately after it is defined.

//niche hamne kya kiya hai - chai() hi hai jo hamne () ke andar dala aisa karne se block ban jata hai yani ki chai() function ke andar jo bhi likha hai wo sirf usi scope me available hota hai jaha usko define kiya hai. isiliye chai() function ke andar jo bhi likha hai wo global scope me nahi aayega yani ki window object me nahi aayega. isiliye chai() function ke andar jo bhi likha hai wo sirf chai() function ke andar hi available hoga.

(function chai(){//named function yani ki named iife chai ye name hai function ka jo hamne define kiya hai. isiliye chai() function ke andar jo bhi likha hai wo sirf chai() function ke andar hi available hoga.
    console.log("Hello, Omkar!");
    // chai() function ke andar jo bhi likha hai wo sirf chai() function ke andar hi available hoga.
    // isiliye chai() function ke andar jo bhi likha hai wo global scope me nahi aayega yani ki window object me nahi aayega.

}) (); // ; - ye semicolon hai agar ye hamne execution ke bad lagaya hi nahi to error ayega kyu  ki uske alava ham alag function ko likh nahi payenge


( (name) =>{//unname iife yani ki no function name
    console.log(`Hello, ${name} kaise ho?`);
}) ('Omkar')