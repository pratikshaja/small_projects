//  function Example(){
//     debugger;
// console.log("hello");
// debugger;
// console.log(jfsdj);
// }

//let practice question
let name = "Pratiksha" 
{ 
    let name = "Pradnya" 
    console.log(name);
 } 
console.log(name);

//data type question
let myName = "Pratiksha";
let age = 25;
let isStudent = true;
let address ;
let email = null;
let arr = ["pink", "gray", "white" , "yellow"];
let myObj = {
    name : "Pratiksha",
    age : 24,
}

//for of loop
let person = {
    name: "Pratiksha", 
    age: 25
};
for (let key in person) {
  console.log(key + ": " + person[key]);
}
//functions
function square (num) {
    return num * num ;
}

console.log(square(4));

//arrow function
const multiply = (a ,b) =>{
    return a * b;
}

console.log(multiply(6,4));

//function expression

let greetUser = function (name){
    console.log("hello" +  " " + name);

}

greetUser("pratiksha");

//object
let book = {
  title: "The Alchemist",
  author: "Paulo Coelho",
  year: 1988
};

console.log(book)

book.pages = 197;        // Add
console.log(book)
book.year = 1993;        // Update
console.log(book)
delete book.pages;       // Delete
console.log(book)

book.summary = function() {  // Method
  console.log(this.title + " by " + this.author + ", published in " + this.year);
};

book.summary(); // The Alchemist by Paulo Coelho, published in 1993

console.log(book)

//destructuring 
let arr1 = [10, 20, 30, 40];
let [x, , y] = arr1;
console.log(x, y);
//callback
function fileDownload (callback){
  console.log("Downloading start")

  setTimeout(() => {
    console.log("Downloading Filename")
    callback();

    
  }, 2000);

}
fileDownload(()=>{
  console.log("completed")
})