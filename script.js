let display = document.getElementById("display");

let buttons = document.querySelectorAll(".buttons button");

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        let value = button.innerText;

        if(value === "="){

            calculate();

        }

        else if(value === "C"){

            clearDisplay();

        }

        else if(value === "⌫"){

            deleteLast();

        }

        else{

            appendValue(value);

        }

    });

});

function appendValue(value){

    display.value += value;

}

function clearDisplay(){

    display.value = "";

}

function deleteLast(){

    display.value = display.value.slice(0,-1);

}

function calculate(){
if(display.value === ""){
    return;
}
    try{

        let result = eval(display.value);

        if(result === Infinity || result === -Infinity){

            alert("Cannot divide by zero");

            display.value = "";

        }

        else{

            display.value = result;

        }

    }

    catch{

        alert("Invalid Operation");

        display.value = "";

    }

}
document.addEventListener("keydown", function(event){

    let key = event.key;

    if(key >= "0" && key <= "9"){

        appendValue(key);

    }

    else if(key == "+" || key == "-" || key == "*" || key == "/" || key == "."){

        appendValue(key);

    }

    else if(key == "Enter"){

        calculate();

    }

    else if(key == "Backspace"){

        deleteLast();

    }

    else if(key == "Escape"){

        clearDisplay();

    }

});