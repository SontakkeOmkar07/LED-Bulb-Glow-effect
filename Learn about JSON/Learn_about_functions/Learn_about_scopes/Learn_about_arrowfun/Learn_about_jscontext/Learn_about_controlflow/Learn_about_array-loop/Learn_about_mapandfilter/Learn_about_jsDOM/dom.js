// dom-document object model

//ex-1
//theory:- ham dom ka use browser me use karte hai ,lets say hamne 1 webpage tayyar kiya hai aur usme hame koi heading ya aur koi bhi change karna hai to iise ye bahut easy ho jata hai

//dom ke undar bahut sare methods hote hai 
//- document.querySelector('h1') - isse h1 tag ko select kar sakte hai
//- document.querySelectorAll('h1') - isse h1 tag ke sare elements
//- document.getElementById('id') - isse kisi bhi element ko id ke through select kar sakte hai
//- document.getElementsByClassName('class') - isse kisi bhi element ko class ke through select kar sakte hai
//- document.getElementsByTagName('tag') - isse kisi bhi element ko tag ke through select kar sakte hai


//NodeList- isse ham kisi bhi element ko select kar sakte hai aur uske andar ham methods use kar sakte hai jaise ki forEach, map, filter, etc.
//ye array nahi hota hai lekin iske andar ham array ke methods use kar sakte hai
// HTMLCollection - isse ham kisi bhi element ko select kar sakte hai aur uske andar ham methods use kar sakte hai jaise ki forEach, map, filter, etc.
//ye bhi array nahi hota hai lekin iske andar ham array ke methods use kar sakte hai 

//dom - iske andar parent element, child element, sibling element, etc. hote hai
//ham html page pe jo bhi likhte hai vo sara dom hai
//ham dom ke through html page ko manipulate kar sakte hai
//ham dom ke through html page ko read kar sakte hai
//ham dom ke through html page ko write kar sakte hai
//hamne 1 div liya uske undar hamne 4 divs liye .to ye jo 4divs hai vo 1div ke childes hai aur 1div parent hai
//comment bhi child hota hai
//ham js ke memory ke andar yani ki dom create karna hai to hamne 1 div liya uske undar hamne 4 divs liye .to ye jo 4divs hai vo 1div ke childes hai aur 1div parent hai/
//lekin vo dikhta nahi kyu ki hamne usko html page me attach nahi kiya hai



//agar hame dom me value edit ya delete karni ho to kaise karte hai
//note - jab bhi ham edit karte hai to innerHTML ka use jyada mat karo .iski jagah pe app textContent ka use karo
//- document.querySelector('h1').textContent = 'New Heading' - isse h1 tag ki value change kar sakte hai
//- document.querySelector('h1').innerHTML = '<span>New Heading</span
// replaceWith() ka use karke kisi bhi element ko replace kar sakte hai
//outerHTML ka use karke kisi bhi element ko replace kar sakte hai
//ex-1
const store = document.querySelector('h1').replaceWith('<h2>New Heading</h2>');

//delete ya remove kaise karte hai
//KUCH NAHI bas remove() method ka use karte hai

//EX1
const store1 = document.querySelector('h2').remove();



