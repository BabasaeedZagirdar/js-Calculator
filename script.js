function appendToDisplay(value) {
    const display= document.getElementById('display');
    display.value= (display.value === '0') ? value : display.value + value;
    updateResult(display.value);
}
function clearDisplay() {
    const display= document.getElementById('display');
    display.value= '0';
    updateResult();
}
function calculateResult() {
    const display= document.getElementById('display');
    try {
        const result= eval(display.value);
        display.value= result;
    } catch (error) {
        display.value= 'Error';
    }
        updateResult(display.value);
}

    function updateResult() {

}