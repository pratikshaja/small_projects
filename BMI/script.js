// const form = document.querySelector('.form');

// form.addEventListener('submit', function(e){
//     e.preventDefault();

//     const height = parseInt(document.querySelector('#height').value);
//     const weight = parseInt(document.querySelector('#weight').value);
//     const res = document.querySelector('res')
// })


// console.log(e.code);



//synchronous code
// console.log("Hii");
// console.log("Hello");
// console.log("promises in js");

//Asynchronous

// console.log("hii -1");
// setTimeout(function(){
//     console.log("Hii is display after two seconds 2")
// }, 2000)

// console.log("promises in js 3");


//promises example -1
// const promiseExample =  new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve({username:"John" ,email:"john@gmail.com"})
//         console.log();
//     },2000)
// })

// promiseExample.then(function(user){
//     console.log(user);
// })

//promises example -2

const promise = new Promise((resolve, reject)=>{
    setTimeout(function(){
       // resolve();
       reject();
    }, 3000)
})

const onfullfill = ()=>{
    console.log("resolve  is called after fullfilled state")
}

const onRejected =()=>{
    console.log("error")
    console.log("reject is called after rejected state")
}

promise.then(onfullfill);
promise.catch(onRejected);

//fetch returns promises
let num1 = 24;
let num2 = 24;

let sum = num1 + num2;
//console.log(sum);
async function getData() {
    let resultData = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    );
    console.log(await resultData.json());
    
}

getData();
console.log(sum);


//lexical scoping in js

function outer(){
    let name = "Pratiksha";
    console.log("from outer name", name);
   // console.log("from outer name", secret); parent function can not access the data of the child function 

    function inner(){
        let secret = "password"
       console.log("name" , name)
    }
    function innerTWo(){
        console.log("from innerTwo name",name )
    //    console.log("from innerTwo name",secret )  sibling function cannot access data of the other sibling function but it can access the parent data 

    }
    inner();
    innerTWo();
}
outer();

//closures
