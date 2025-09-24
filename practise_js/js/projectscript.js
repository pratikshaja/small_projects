// display prompt name using hello message

const buttonElement = document.querySelector('button');
const spanElement = document.getElementById('updatecontent');

buttonElement.onclick = function(){
    const userName = prompt("Enter Your Name");
    spanElement.textContent = userName ;
}