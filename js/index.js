console.log("hello world");
console.log('HI Pratiksha');
let name1='pratiksha';
console.log(name1);
let person={
    age:24,
    name2:"john"
};
console.log(person);

let bookName = ['Head first c','clean code'];
console.log(bookName);

function message(){
    console.log("Hello everyone !!");
    console.log("Have Good Day !!");
}

message();
//cube function
function cube (number){
    return number * number * number;
}

let number = cube(4);
console.log(number);

// let, var,const
var a=10;
var a=24;
console.log(a);
let b=6;
b=10;
console.log(b);

let c = 47;
let d = 4;
console.log("c+d", c+d);
console.log("c-d", c-d);
console.log("c*d", c*d);
console.log("c/d", c/d);
console.log("c%d", c%d);
console.log("c++", c++);
console.log("c--", c--);
// console.log("c**d", c**d);
// console.log("c**d", c**d);
// console.log("c**d", c**d);

/*let e= prompt ("what's your age")
e= Number.parseInt(a)
if(e>0){
    alert("this is a valid age")
}
*/
// switch case
const exper = "sunday";
switch(exper){
    case 'Monday':
    console.log("today is monday");
    break;
    case 'Tuesday':
    console.log("today is Tuesday");
    break;

    case 'Wednesday':
    console.log("today is Wednesday");
    break;

    case 'Thursday':
    console.log("today is Thursday");
    break;

    case 'Friday':
    console.log("today is Friday");
    break;

    case 'Saturday' :
    console.log("today is Saturday");
    break;

    case 'sunday':
    console.log("today is sunday");
    break;
    default:
        console.log("enter valid name of day");
}

// practise question
let n1 = 4
let n2 = 6
console.log(n1+n2)
console.log(typeof (n1+n2))

let p=4
let p2="4"
console.log(p==p2)
console.log(p===p2)

var x = 2;
var y = "2";
console.log(x == y)  // Returns true since the value of both x and y is the same
console.log(x === y)
let r= null;

// object in js
const student ={
    fullName : "Pratiksha",
    age : 24,
    ispass :true

};
const profile={
    username: "pratiksha" ,
    post : 200,
    isFollow:true,
    followers:300,
    following:24
};

//operators in js
//1.arithmetic operators
let n3 = 10;
let n4 = 2;
console.log("n3+n4=", n3+n4);
console.log("n3-n4=", n3-n4);
console.log("n3*n4=", n3*n4);
console.log("n3/n4=", n3/n4);
console.log("square of 10", n3**n4);
//console.log("--n3 =", --n3); //predecrement first decrease value 
console.log("n4++ =", n4++); //postdecrement the value does not change the value change next line
console.log("n4++ =", n4); //postdecrement the value does not change the value change next line

//2.Assignment operator
// n3 += 4;
// console.log("n3 =", n3) //n3= n3+4
n3 -= 4;
console.log("n3 =", n3) //n3 = n3-4

//3.comparison operator
let q = 4;
let w = 5;

console.log("4<=5",q<=w);
console.log(">4=5",q>=w);
//logical operator and, or, not

let cond1 = q<w;
let cond2 = q==w;
console.log("cond1 && cond2 =",cond1&&cond2);
console.log("cond1 || cond2 =",cond1||cond2);

//conditional 
let age=24;
age>=18 ? "adult" :"not adult";

//practise question


let num = prompt("enter a number");
if (num % 5 === 0){
    console.log(num, "is multiple of 5");
}else{
    console.log("number is not multiple of 5")
}