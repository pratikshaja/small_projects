const generatbtn = document.getElementById('generatebtn');
const numberElement = document.getElementById('randomno');

generatbtn.addEventListener("click",()=>{
    const randomno = Math.floor(Math.random() * 100) + 1;
    numberElement.textContent =randomno;
});

const myArr = [0,1,2,3,4]

console.log("A", myArr);

console.log(myArr.splice(5,24,'s'));


const months = ['Jan', 'March', 'April', 'June'];
console.log(months)
months.splice(1, 0, 'Feb');
// Inserts at index 1
console.log(months);
// Expected output: Array ["Jan", "Feb", "March", "April", "June"]
months.splice(4,3,2)
console.log(months)
months.splice(4, 1, 'May');
// Replaces 1 element at index 4
console.log(months);
// Expected output: Array ["Jan", "Feb", "March", "April", "May"]
//functions with hoisting

console.log(addition(2,4))



function addition(num1, num2){
    return num1 + num2
}

//function expression

//console.log(calculate(5,3)) it get errors cannot access function before intialization


const calculate = function substraction(num1, num2){
    return num1 - num2
}

//arrow function 

const numbers = [3,5,6,7,9];

// to avoid global scope pollution in program we use immediately invoked function expressions

(function greet(){
    console.log("Hello !!")
})();

//loop on array

const arr = ['january', 'feb','march', 'may']

for(const month of arr){
    console.log(month);
}


//array using forEach

const programmingLanguage = ['c','java','python','c#' ,'js']

programmingLanguage.forEach(function(item){

    console.log("programming language is :" ,item)
})

//array of objects

const languages =[
    {
        language :"c",
        extension:".c"
    },
    {
        language :"java",
        extension:".java"
    },
    {
         language :"c++",
        extension:".cpp"
    }
]

languages.forEach((item,index, languages)=>{
    console.log("language  ",item.language ,"with their file extension",item.extension)

})

//filter()

const myNums = [1,2,3,4,5,6,7,8,9,10];

const evenNum = myNums.filter((num)=> {
   return  num% 2 ===0
})
console.log(evenNum)


const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
  ];

  const newbook = books.filter((bk)=>{
    return bk.genre ==="Science"
  })

  console.log(newbook)




