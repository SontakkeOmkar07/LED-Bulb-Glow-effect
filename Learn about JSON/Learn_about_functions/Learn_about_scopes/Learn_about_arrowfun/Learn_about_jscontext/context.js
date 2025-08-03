//js me 2 context execution context hote hai - global context and function context

// global context me jo bhi likhte hai wo global scope me aata hai yani ki window object me aata hai.

//browser me call stack kya hota hai - one() ,two() and three() - ye sab function hai jo call stack me aate hai. call stack me jo bhi function call hota hai wo sab function context me aata hai.
//jaise agar hamne one() call kiya to vahi pahla chalega fir one by one chalenge

//jab ham function me koi result return karte hai to wo result hai global execution me jata hai.call stack me aata hai. jaise agar hamne one() me return kiya to wo result call stack me aata hai. fir two() me bhi return kiya to wo result call stack me aata hai. fir three() me bhi return kiya to wo result call stack me aata hai. isiliye jab ham function me koi result return karte hai to wo result call stack me aata hai.
//lekin pahle memory me sare undefined hote hai. fir jab ham function call karte hai to wo function context me aata hai. fir jab ham function me koi result return karte hai to wo result call stack me aata hai.

//ex-1
let val1 = 10;
let val2 = 20;
const add = (num1,num2) => {
    let result = num1 + num2; //result variable function context me hai
    return result;
}   

let result = add(val1,val2);
 //result variable global context me hai
 let result2 = add(30,40); //result2 variable global context me hai

 console.log(result2); // Output: 30