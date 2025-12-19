let input= document.getElementById('inputbox')
let buttons = document.querySelectorAll('button')
let string="";
let arr=Array.from(buttons);
arr.forEach(button=>{
    button.addEventListener('click',(e)=>{
        if(e.target.innerHTML=='='){
            string=eval(string);
            input.value=string;

        }
        else if(e.target.innerHTML=='AC'){
            string="";
            input.value=string;
        }
        else if(e.target.innerHTML=='DEL'){
            string=string.substring(0,string.length-1);
            input.value=string;

        }
        else{
            string=string+e.target.innerHTML;
            input.value=string;
        }
    }
)
}
)
//Keyboard Support
document.addEventListener("keydown", (e) => {
    const key = e.key;

    if (
        (key >= '0' && key <= '9') ||
        key === '+' || key === '-' ||
        key === '*' || key === '/' ||
        key === '.' || key === '%'
    ) {
        string += key;
        input.value = string;
    }
    else if (key === 'Enter') {
        if (string !== "") {
            string = eval(string);
            input.value = string;
        }
    }
    else if (key === 'Backspace') {
        string = string.substring(0, string.length - 1);
        input.value = string;
    }
    else if (key === 'Escape') {
        string = "";
        input.value = string;
    }
});
