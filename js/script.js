//practise question
/*let num = prompt("enter a number");
if (num % 5 === 0){
    console.log(num, "is multiple of 5");
}else{
    console.log(num,"number is not multiple of 5")
}*/

//question
/*
let percentage=88;

if(percentage>=90 && percentage <=100){
    grade="A";
}
else if(percentage>=70 && percentage <=89){
    grade="B";
}
else if(percentage>=60 && percentage <=69){
    grade="c";
}
else if(percentage>=50 && percentage <=59){
    grade="d";
}
else if(percentage>=0 && percentage <=49){
    grade="F";
}
console.log("according to your percentage, your grade is :", grade);
*/

//loops in js
/*
for(let i=1; i<=10; i++){
    console.log("hiii");
}

//SUM OF 1 TO N
let sum = 0;
for(let i=1; i<=24; i++){
    sum= sum+i;

}
console.log(sum);
console.log("loop is ended");
*/

//for of loop used for arrays and string
let str = "pratiksha";
for(let i of str){
    console.log("i", i);
}


//question print even numbers from 1 to 100

for(let no=0; no<=100; no++){
    if(no % 2 === 0){
        console.log("no",no);
    }
}

//question enter random number then take input from the user and check the number in input is equal to random number

/*let gamenum = 24;
let usernum=prompt("Guess the number");
while(gamenum != usernum){
   usernum =prompt("You enter wrong number try again"); 
}
console.log("congralations you guess right number");
*/

//string in js
let str1 = "pratiksha";
console.log(str1[4]);

//template literal

//practise question
/*let fullname= prompt("enter full name");
let usernm= "@" + fullname +fullname.length; 
console.log(usernm);
*/


//array
let fruits =['mango', 'banana','apple','grapes'];
for(let i=0;i < fruits.length;i++){
    console.log(fruits[i]);
}

//find the average marks of given array
let marks = [85,77,76,56,90];
let sum = 0;
for(let val of marks){
    sum+=val;
}
console.log(sum);
let avg = sum/marks.length ;
console.log("average marks of student is", avg);

//arrays push() pop()
let veggies =["potato","tomato","broccoli","brinjal"]
console.log("veggies are",veggies);

//practise question
let companies = ["Bloomberg", "Microsoft","Uber", "IBM" ,"Google"];
console.log(companies);
companies.shift();
console.log(companies);
companies.splice(2,1,"ola");

//function
function add(x,y){
    s=x+y;
    return s;

}

let addval=add(20,4);
console.log(addval);

//arrow sum function

const arrowSum =(a,b) =>{
    console.log(a+b);
};

 //arrow function multiplication
 const arrowMul = (m,n) =>{
    console.log(m*n);
 };

 //count vowels in given string
 function countVowels(str){
    count =0;
    for(let vowel of str){
        if(vowel === "a" ||vowel === "e" ||vowel === "i" ||vowel === "o" ||vowel === "u"  ){
            console.log(vowel);
            count++;
        }
    }
    return count ;
 }

 // arrow function count vowels in given string
 const countVow=(str)=>{
    count =0;
    for(let vowel of str){
        if(vowel === "a" ||vowel === "e" ||vowel === "i" ||vowel === "o" ||vowel === "u"  ){
            console.log(vowel);
            count++;
        }
    }
    return count ;
 }
