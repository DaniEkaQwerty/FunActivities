Aray = [];
// An aray is an ordered collection of values.
// each value is called Element.
// Aray can have any type

// let a = [1,2,3];
// let b = [1,...a,8];
// console.log(b) 

let c = [..."hello"]
console.log(c)

// create aray
let d = new Array();
let e = new Array(10);
// Array literals
// The ... spread operator on an iterable object
// The Array() constructor
// The Array.of() and Array.from() faction methods


// reading and creating array
let a = ['world'];
let value = a[0];
a[1] = 3.14 //make new value
let i = 2; //make space and new value
a[i] = 3;
a[i + 1] = 'hello'; //make new value again
a[a[i]] = a[0]; //modifie index 3 to 'world'
console.log(a)
// mid is last index divine by 2 