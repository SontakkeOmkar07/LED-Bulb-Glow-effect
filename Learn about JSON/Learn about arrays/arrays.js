 //some methods in arrays 

 // -push(),pop(),includes(),indexOf(),unshift(),shift(),slice(),splice()

 //slice() and splice()  in this method related ask question in interview- difference between slice and splice

let arr = [1, 2, 3, 4, 5];

console.log("A" ,arr);

const myn1 = arr.slice(1, 3);// slice method is used to extract a section of an array and returns a new array
console.log(myn1);
console.log("B",arr)

const myn2 = arr.splice(1, 3);// jab hum ye fun use karte hai array me tab jitni range dete hai utna elements ko ye hata deta hai
console.log("C", arr);
console.log(myn1);


//spread operator kya hai-kuch nahi 1 example lete hai -lets say 1 cath ka glass hai usko apne niche giraya to vo tut gaya matlab spread hua
//aise hi array me hota hai - agar hame 1 arr liya aur usme ham 1 dusra naya arr add karne wale hai tab isko use kar sakte hai simply-concat karte hai 
//denoted-...
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [...arr1, ...arr2]; // spread operator se dono array ko concat kar diya
console.log(arr3); // Output: [1, 2, 3, 4

//agar array me multiple array  hai aur hame vo 1 arr me chahiye to to flat operator use karte hai
let nestedArray = [1, 2, [3, 4], [5, 2]];
let flatArray = nestedArray.flat(); // flat method se nested array ko flat kar diya 
console.log(flatArray); // Output: [1, 2, 3, 4, 5, 6]


//isArray() method kya hai- isse pata chalta hai ki jo variable hai vo array hai ya nahi
let isArrayCheck = Array.isArray("Omkar"); // isArray method se check karte hai
console.log(isArrayCheck); // Output: true
//from() method kya hai- isse array me convert karte hai kisi bhi object ko
let fromObject = Array.from("Omkar"); // from method se string ko array me convert kar diya
console.log(fromObject); // Output: ['O', 'm', 'k', 'a 

//interesting case in asked interview-

console.log(Array.from({name : "Omkar", age : 20})); // Output: [undefined, undefined] - kyuki object me sirf key hai value nahi hai
//name 1 key hai aur omkar uska value hai aur ham bol rahe hai ki array me convert karo tab vo empty array return karega kyuki object me sirf key hai value nahi hai

