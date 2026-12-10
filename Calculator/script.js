const output = document.querySelector('.output-js')
const calculator = document.querySelector('.calculator-js')

let expression = ''
const invalidFirstElement = ['+', '-', '*', '/', '=', 'Back', '%', 'AC', '.', '00']
const operators = ['+', '-', '*', '/', '%', '.']

document.addEventListener('keydown', (e) => {
    const key = e.key
    const button = calculator.querySelector(`[data-value='${key}']`)
    if(button){
        processInput(button.textContent)
    }
})

calculator.addEventListener('click', (event) => {
    if(event.target.matches('button')) {
        processInput(event.target.textContent)
    }
})

function processInput(button){
    if(expression.length === 0 && invalidFirstElement.includes(button)){
        return
    }
    if(button === "Back"){
        backSpace()
        return
    }
    if(button === '='){
        calculate()
        return
    }
    if(button === 'AC'){
        allClear()
        return
    }
    if(button === '.'){
        if(doubleDecimal()){
            return
        }
    }
    const lastChar = expression.at(-1)
    if(operators.includes(button) && operators.includes(lastChar)){
        return
    }
    if(button === '%'){
        expression += '%*'
        displayOutput(expression)
        return
    }
    expression += button
    displayOutput(expression)
}

function displayOutput(expression){
    output.textContent = expression
}

function calculate(){
    const lastChar = expression.at(-1);
    if(operators.includes(lastChar)){
        return
    }
    const temp = math.evaluate(expression)
    const ans = math.round(temp, 5)
    expression = `${ans}`
    displayOutput(ans)
}

function backSpace(){
    expression = expression.slice(0, -1);
    displayOutput(expression);
}

function allClear(){
    expression = "";
    output.textContent = "";
}

function doubleDecimal(){
    for(let i = expression.length - 1; i >= 0; i--){
        const element = expression[i];
        if(element === "."){
            return 1
        }
        if(operators.includes(element)){
            break
        }
    }
    return 0
}
