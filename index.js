const value=document.getElementById("temperature");
const c_f=document.getElementById("celsius");
const c_c=document.getElementById("Fahrenheit");
const result=document.getElementById("result");

const fahrenheit = (temp * 9 / 5) + 32;
const celsius = (temp - 32) * 5 / 9;

function convert(){
    
    let temp = Number(value.value);

    if (!c_f.checked && !c_c.checked) {
        result.textContent = "Select a unit.";
        return;
    }
    else if (value.value === "") {
        result.textContent = "Please enter a temperature.";
        return;
    }
    else if (c_f.checked){
        Fahrenheit = (temp * 9/5) + 32;
        result.textContent = `${temp.toFixed(2)} °C = ${Fahrenheit.toFixed(2)} °F`;
    }
    else if (c_c.checked){
        Celsius = (temp - 32) * 5/9;
        result.textContent = `${temp.toFixed(2)} °F = ${Celsius.toFixed(2)} °C`;
    }
}