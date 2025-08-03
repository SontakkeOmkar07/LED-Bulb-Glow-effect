//iske undar ham switch case use karenge - agar hame bahut sare if else use karne hai to isse accha switch case use karo time saving ke liye 
//switch case me jo bhi likhte hai wo global context me aata hai yani ki window object me aata hai.


const month = 3

switch (month) {//month yani ke ue key hoti hai switch ke andar (variable)
    case 1: //case 1 me agar month ki value 1 hai to ye chalega
        console.log("January");
        break 
    case 2: //case 1 me agar month ki value 1 hai to ye chalega
        console.log("February");
        break 
 
    case 3: //case 1 me agar month ki value 1 hai to ye chalega
        console.log("March");
        break
    case 4: //case 1 me agar month ki value 1 hai to ye chalega

        console.log("April");
        break;

        default: //default case me agar month ki value 1,2,3,4 nahi hai to ye chalega
        console.log("Invalid month");
        break;
}
    