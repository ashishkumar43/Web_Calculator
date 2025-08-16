function valueadd(value) {
    document.getElementById("display").value += value;
}

function calculate() {
    let display = eval(document.getElementById("display").value);
    document.getElementById("display").value = display;
}

function displayclear() {
    document.getElementById("display").value = "";
}   


// let string="";
// let buttons=document.querySelectorAll('.button');
// Array.from(buttons).forEach((button)=>{
//     button.addEventListener('click',(e)=>{
//         if(e.target.innerHTML == '='){
//             string=eval(string);
//             document.querySelector('input').value=string;
//         }
//         else{
//             console.log(e.target)
//             string=string+e.target.innerHTML;
//             document.querySelector('input').value=string;
//         }
//     })
// })