 const body = document.querySelector("body");
const btn = document.querySelectorAll(".btn");

btn.forEach((btn)=>{
    console.log(btn);
    btn.addEventListener('click', function(e){
        console.log(e)
        console.log(e.target);
        const colorval = e.target.id;

        // color switcher using if 

       if(e.target.id == 'yellow') {
        body.style.backgroundColor = e.target.id
       }
       if(e.target.id == 'green') {
        body.style.backgroundColor = e.target.id
       } 
        if(e.target.id == 'red') {
        body.style.backgroundColor = e.target.id
       } 
        if(e.target.id == 'blue') {
        body.style.backgroundColor = e.target.id
       }  
       if(e.target.id == 'purple') {
        body.style.backgroundColor = e.target.id
       }

    //color switcher using switch

    // switch(colorval){
    //     case  'yellow' :
    //         body.style.backgroundColor = e.target.id;
    //         break;
    //     case  'red' :
    //         body.style.backgroundColor = e.target.id;
    //         break;
    //     case  'blue' :
    //         body.style.backgroundColor = e.target.id;
    //         break;
    //     case  'green' :
    //        body.style.backgroundColor = e.target.id;
    //        break;
    //     case  'purple' :
    //         body.style.backgroundColor = e.target.id;
    //         break;
    // }
        
    })
})