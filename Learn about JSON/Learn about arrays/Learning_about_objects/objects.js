 // there are two types of objects in JavaScript: object literals and object constructors
// //object literals are created using curly braces {} and object constructors are created using the new keyword
const mykey1 = Symbol("key1"); // Symbol is a primitive data type in JavaScript that is used to create unique identifiers
const myDetails = {

    name: "Omkar",
    age: 20,
    isStudent: true,
    [mykey1]: "This is a unique key",
    subjects: ["Math", "Science", "English"],
    address: {
        city: "Pune",
        state: "Maharashtra",
        country: "India"
    },    
}

//ye interview me pucha jata hai ki object me key kaise banate hai to isiliye symbol ka use karte hai kyuki symbol se unique key banti hai

//agar hame object me se kisi key ki value chahiye to usko dot notation se ya phir bracket notation se access kar sakte hai
console.log(myDetails.name); // Output: Omkar
console.log(myDetails["age"]); // Output: 20
console.log(myDetails.mykey1); // output ata hai lekin symbol ata nahi string ati hai to isiliye key ko [mykey1] se access karte hai
console.log(myDetails[mykey1]); // Output: This is a unique key


//agar hame object me se kisi key ki value change karni hai to usko dot notation se ya phir bracket notation se change kar sakte hai
myDetails.name = "Omkar Patil"; // changing the value of name key



//constructor se object kaise banate hai-isko ham skeleton kehte hai
// const myDetailsConstructor = new Object(); // creating an object using Object constructor
// myDetailsConstructor.name = "Omkar Patil"; 
// // adding key value pairs to the object
// myDetailsConstructor = {};// aise bhi likh kar key and value pairs add kar sakte hai
// myDetailsConstructor.age = 20;
// myDetailsConstructor.isStudent = true;
// myDetailsConstructor.subjects = ["Math", "Science", "English"];
// console.log(myDetailsConstructor); // Output: Omkar Patil


//ab sikhte hai nested objects kya hote hai- jab ek object ke andar dusra object hota hai to usko nested object kehte hai
const nestedObject = {
    name: "Omkar",
    age: 20,
    address: {
        city: "Pune",
        state: "Maharashtra",
        country: "India"
    },
    subjects: ["Math", "Science", "English"]
}

console.log(nestedObject.address); // Output: Pune


//agr hame obgect ko concat karna hai to uske liye assign() method use karte hai- ye method ek ya zyada source objects se properties ko target object me copy karta hai
const targetObject = { name: "Omkar" };
const sourceObject = { age: 20, isStudent: true };  
const mergedObject = Object.assign({},targetObject, sourceObject);// yaha pe {} ye use karna jaruri nahi hai lekin samaj a jata hai ki sare value {} ke undar jane vale hai // merging the source object into target object
console.log(mergedObject); // Output: { name: 'Omkar', age://
//Object- ye use karte hai object ke liye- isme key aur value dono hote hai
// 20, isStudent: true }

// ab agar advanced objects concat karna hai to uske liye spread operator use karte hai
const advancedTargetObject = { name: "Omkar" };
const advancedSourceObject = { age: 20, isStudent: true, subjects: ["Math", "Science", "English"] };
const advancedMergedObject = { ...advancedTargetObject, ...advancedSourceObject }; // merging the source object into target object using spread operator
console.log(advancedMergedObject); // Output: { name: 'Omkar', age:


//agar hame object me key ko lena hai to uske liye Object.keys() method use karte hai- ye method object ke keys ko array me return karta hai
const objectKeys = Object.keys(myDetails); // getting the keys of the object    
console.log(objectKeys); // Output: ['name', 'age', 'isStudent', 'subjects', 'address']
//similarly agar hame object me value ko lena hai to uske liye Object.values() method use karte hai- ye method object ke values ko array me return karta hai
const objectValues = Object.values(myDetails); // getting the values of the object      
console.log(objectValues); // Output: ['Omkar', 20, true, ['Math', 'Science', 'English'], { city: 'Pune', state: 'Maharashtra', country: 'India' }]


//agar hame objects me key define kiya hai ya nahi usko kaise dekh sakte hai 
// iske liye Object.hasOwn() method use karte hai- ye method check karta hai ki object me key hai ya nahi
const hasNameKey = myDetails.hasOwnProperty(( "name")); // checking if the object has key 'name'
console.log(hasNameKey); // Output: true


//