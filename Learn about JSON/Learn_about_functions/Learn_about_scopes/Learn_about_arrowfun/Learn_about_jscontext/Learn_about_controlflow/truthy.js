// //trrue value kya hoti hai - true value yani ki jo bhi value true hoti hai wo truthy value hoti hai. jaise ki 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20 - ye sab truthy value hai.
// //false value kya hoti hai - false value yani ki jo bhi value false hoti hai wo falsy value hoti hai. jaise ki 0, null, undefined, NaN, "" - ye sab falsy value hai.

// //ex-1

// let value = 10; //value variable global context me hai
// if (value) { //if condition me value variable ko check kar rahe hai     
//     console.log("Value is truthy"); //agar value variable ki value truthy hai to ye chalega
// } else {    
//     console.log("Value is falsy"); //agar value variable ki value falsy hai to ye chalega
// }

// //ex-2//

// //false value kya hoti hai - false value yani ki jo bhi value false hoti hai wo falsy value hoti hai. jaise ki 0, null, undefined, NaN, "" - ye sab falsy value hai.

// //kisko falsy value kehte hai - false, 0, null,BigInt 0n, undefined, NaN, "" ,-0 - ye sab falsy value hai.

// //truty value kya hoti hai - true value yani ki jo bhi value true hoti hai wo truthy value hoti hai. jaise ki 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20 - ye sab truthy value hai.
// //aur "0",function() {} -(also truthy hi hota hai) "false"," " (agar hamne  string ke andar koi bhi value likhi to who truthy he ban jati hai)



// //agar hame kisi bhi array ko dekhna hai ki kya who empty hai ya nahi to hame us array ki length check karni hoti hai. agar length 0 hai to who empty hai. agar length 0 se jyada hai to who empty nahi hai.
// const userEmail = []; //userEmail variable global context me hai
// if (userEmail.length ==0 ) { //if condition me userEmail variable ki length ko check kar

//     console.log("User email is  empty"); //agar userEmail variable ki length 0 se jyada hai to ye chalega
// } else {        
//     console.log("User email is not empty"); //agar userEmail variable ki length 0 hai to ye chalega
// }

// //agar koi empty object hai ya nahi to kaise dekhe

// const user = {user : "omkar"}; //user variable global context me hai
// if (Object.keys(user).length === 0) { //Object.keys(user) se user   
//     console.log("User object is empty"); //agar user object ki length 0 hai to ye chalega
// } else {
//     console.log("User object is not empty"); //agar user object ki length 0 se jyada hai to ye chalega
// }

 
//what is Nullish Coalescing Operator (??) - Nullish Coalescing Operator (??) ka use hum tab karte hai jab hame kisi variable ki value check karni hoti hai ki wo null ya undefined hai ya nahi. agar wo null ya undefined hai to hum us variable ko kisi dusre value se replace kar sakte hai. jaise ki agar hame kisi variable ki value null ya undefined hai to hum us variable ko 0 se replace kar sakte hai. agar wo null ya undefined nahi hai to hum us variable ki value ko hi use karte hai.   

// let val ;

// val = 5 ?? 10; //agar val variable ki value null ya undefined hai to val variable ko 0 se replace kar do. agar val variable ki value null ya undefined nahi hai to val variable ki value ko hi use karo.

// console.log(val); // Output: 5

// val = null ?? 10; //agar val variable ki value null hai to val variable ko 10 se replace kar do. agar val variable ki value null nahi hai to val variable ki value ko hi use karo.

// console.log(val); // Output: 5

// val = undefined ?? 10; //agar val variable ki value undefined hai to val variable ko 10 se replace kar do. agar val variable ki value undefined nahi hai to val variable ki value ko hi use karo.

//Ternary Operator (?:) - Ternary Operator (?:) ka use hum tab karte hai jab hame kisi variable ki value check karni hoti hai ki wo null ya undefined hai ya nahi. agar wo null ya undefined hai to hum us variable ko kisi dusre value se replace kar sakte hai. jaise ki agar hame kisi variable ki value null ya undefined hai to hum us variable ko 0 se replace kar sakte hai. agar wo null ya undefined nahi hai to hum us variable ki value ko hi use karte hai.

// condition ? valueIfTrue : valueIfFalse; //agar condition true hai to valueIfTrue return karo. agar condition false hai to valueIfFalse return karo.

const iceCream = "Vanella"; //iceCream variable global context me hai

const favoriteFlavor = iceCream === "chocolate" ? "Chocolate is my favorite flavor!" : "I prefer other flavors."; //agar iceCream variable ki value chocolate hai to favoriteFlavor variable ko Chocolate is my favorite flavor! se replace kar do. agar iceCream variable ki value chocolate nahi hai to favoriteFlavor variable ko I prefer other flavors. se replace kar do.

console.log(favoriteFlavor); // Output: Chocolate is my favorite flavor!