let input = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            string = eval(string).toString();
            input.value = string;
            saveScreen();
        }else if (e.target.innerHTML == 'AC') {
            string = "";
            input.value = string;
            saveScreen();
        }else if (e.target.innerHTML == 'DEL') {
            string = string.slice(0, -1);
            input.value = string;
            saveScreen();
        }else {
            string += e.target.innerHTML;
            input.value = string;
            saveScreen();
        }
    })
})
function saveScreen(){
    localStorage.setItem("savedScreen",input.value);
}
window.addEventListener("DOMContentLoaded",function() {
    let predata = localStorage.getItem("savedScreen");
    if (predata !== null){
        string = predata;
        input.value = predata;
    }
    
});