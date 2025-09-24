//spread operator - expand the array into elements

const arr1 = [1, 2];
const arr2 = [3, 4];
const combinedArray = [...arr1, ...arr2]; // [1, 2, 3, 4]

const obj1 = { a: 1 };
const obj2 = { b: 2 };
const combinedObj = { ...obj1, ...obj2 }; // { a: 1, b: 2 }



//rest operator - collects multiple elements and condense into single element
const [first, second, ...remaining] = [1, 2, 3, 4, 5];
console.log(first); // 1
console.log(remaining); // [3, 4, 5]


