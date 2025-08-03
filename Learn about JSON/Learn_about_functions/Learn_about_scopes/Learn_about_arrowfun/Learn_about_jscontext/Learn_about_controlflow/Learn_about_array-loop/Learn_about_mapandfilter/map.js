// issme ham filter ka use karte hai. filter ka use hum tab karte hai jab hame kisi array ke elements ko filter karna hota hai. isme hame ek callback function pass karna hota hai jo har element par apply hota hai. isme hame naya array return hota hai jo filtered elements ka hota hai.
    // console.log(item.language);

//filter method for each loop ka advanced hai

//ex-1
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; //numbers variable global context me hai
//filter method ka use karte hai
const evenNumbers = numbers.filter((num) => num >4); //evenNumbers variable me filter method ka use karte hai jo even numbers ko filter karta hai

// console.log(evenNumbers); //Output: [5, 6, 7, 8, 9, 10]


//ex-2  -for each loop ka use karte hai
const myArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; //myArray variable global context me hai

myArray.forEach((num) => {
    if (num > 4) { //agar num 4 se bada hai to
        // console.log(num); //num ko print karte hai
    }
}); //Output: 5 6 7 8 9 10  
//Output: 1 2 3 4 5


//map()- map method ka use karte hai
const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; //myNumbers variable global context me hai
const mappedNumbers = myNumbers.map((num) => {
    if (num > 4) { //agar num 4 se bada hai to
        return num; //num ko return karte hai
    }
    return null; //agar num 4 se chota hai to null return karte hai 
});
// console.log(mappedNumbers.filter(num => num !== null)); //Output: [5, 6, 7, 8, 9, 10]

//jab bhi ham {} open karte hai to uske undaer return likho nahi to undefined ayega

//ex-3 - map method ka use karte hai
const myArray2 = [1, 2, 3, 4, 5 ,6, 7, 8, 9, 10
]; //myArray2 variable global context me hai
const mappedArray = myArray2.map((num) => {
    if (num > 4) { //agar num 4 se bada hai to
        return num; //num ko return karte hai
    }
    return null; //agar num 4 se chota hai to null return karte hai 
});
// console.log(mappedArray.filter(num => num !== null)); //Output: [5,  
// 6, 7, 8, 9, 10]
// console.log(mappedArray); //Output: [null, null, null, null, 5, 6, 7, 8, 9, 10]

//ab padte hai chaining ke baare me
//chaining ka use karte hai jab hame ek hi line me multiple methods ko call
//karna hota hai. isme hame ek method ke output ko dusre method ke input me use karte hai. isme hame code ko concise aur readable banate hai.
//simple lets hamne map() le liya aur usko 1 ya sse koi bhi methods ya map() ko chain kar sakte hai


//ex-1
const numbersArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; //numbersArray variable global context me hai
const result = numbersArray.map((num) => num *10).map((num) => num +1).filter((num) => num > 40); //result variable me map method ka use karte hai jo numbersArray ke elements ko 10 se multiply karta hai, phir uske bad 1 add karta hai aur phir filter method ka use karte hai jo 50 se bade numbers ko filter karta hai
//map method ka use karte hai aur chaining karte hai
//num ye kya hai? - hamne 1 variable liya hai numbersArray usko ham naya shota nam diya vo name apko () ke andar likhna hai ab isme sare numbersArray ki values hogi 
// console.log(result);

//1st map me val thi 1 to 10 ,uske bad vo update ho ke 2nd map me gayi and aise hi continue chalega


//REDUCE METHOD
//reduce method ka use karte hai jab hame kisi array ke elements ko reduce karna hota hai. isme hame ek callback function pass karna hota hai jo har element par apply hota hai. isme hame ek accumulator variable hota hai jo har iteration me update hota hai. isme hame final result return hota hai jo reduced value ka hota hai.
//syntax- array.reduce((accumulator, currentValue) => {

    //reduce() me do chije hote hai 1 - accumulator aur 2 - currentValue. accumulator me hamesha previous value hoti hai aur currentValue me hamesha current value hoti hai. isme hame initial value bhi pass kar sakte hai jo accumulator ki initial value hoti hai.   

//ex-1

const shoppingCart = [ //shoppingCart variable global context me hai
    { item: "js course", price: 3999 },
    { item: "react course", price: 4999 },
    { item: "nodejs course", price: 5999 },
    { item: "python course", price: 6999 },
];
const totalCourseprice=shoppingCart.reduce((acc,item) => acc + item.price, 0); //shoppingCart variable me reduce method ka use karte hai jo shoppingCart ke elements ko reduce karta hai. isme hame accumulator aur currentValue pass karte hai. accumulator ki initial value 0 hoti hai. isme hame final result return hota hai jo total price ka hota hai.
//0 -ye kyu likhte hai- accumulator ko pata nahi hota ki kaha se start karna hai isliye hame initial value pass karte hai. agar hame initial value nahi pass karte hai to accumulator ki initial value undefined hoti hai. isliye hame initial value pass karte hai.

console.log(totalCourseprice)