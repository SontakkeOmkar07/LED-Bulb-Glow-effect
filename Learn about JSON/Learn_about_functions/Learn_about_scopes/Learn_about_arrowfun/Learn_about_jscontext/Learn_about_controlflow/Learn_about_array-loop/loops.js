//for of loop:- ye same for each loop ki tarah hi hota hai. isme bhi hame array ke elements ko iterate karna hota hai. lekin isme hame array ke elements ko directly access kar sakte hai. isme hame index ki jarurat nahi hoti

//ex-1

const arr = [1, 2, 3, 4, 5]; //arr variable global context me hai
for (const element of arr) { //for of loop me arr variable ke elements ko iterate kar rahe hai
    // console.log(element); //har element ko print kar rahe hai   
} //Output: 1 2 3 4 5

//ex-2

const greetings = "Hello Omkar"; //greetings variable global context me hai
for (const greet of greetings) { //for of loop me greetings variable ke elements ko iterate kar rahe hai
    // console.log(`Each char is ${greet}`); //har element ko print kar rahe haif
}



//map() kya hota hai - map() method ka use hum tab karte hai jab hame kisi array ke elements ko modify karna hota hai. isme hame ek callback function pass karna hota hai jo har element par apply hota hai. isme hame naya array return hota hai jo modified elements ka hota hai.

//ex-1
//note  - map ke andar for in loop nahi lagta hai. map ke andar for of loop lagta hai
const map = new Map(); //map variable global context me hai
map.set("name", "Omkar"); //map variable me key-value pair set kar rahe hai
map.set("age", 21); //map variable me key-value pair set kar rahe   
map.set("city", "Ichalkaranji"); //map variable me key-value pair set kar rahe hai

for (const [key,value] of map) {
    // console.log(key,':-',value); //har key-value pair ko print kar rahe hai
    //isko ham kahte hai array ka destructuring
}

//ab object me dekhte hai looop kaise lagate hai
//note  - object ke andar nahi chaltea for of loop

//object ke andar for in loop lagate hai

//for each loop - for each loop ka use hum tab karte hai jab hame kisi array ke elements ko iterate karna hota hai. isme hame array ke elements ko access karne ke liye index ki jarurat nahi hoti. isme hame har element par ek callback function apply hota hai.

//syntax- forEach((element, index) => {

    //ex-1 = array ke andar agar objects hai to agar hame object ke undar ke value ko access karna hai to kaise kar sakte hai aiye jante hai:

    const mycoding = [
        {
            language: "JS",
            languagename: "JavaScript",
        },
        {
            language: "Python",
            languagename: "Python",
        }
    ]

    mycoding.forEach((item) =>{
        console.log(item.languagename);
    })
    






