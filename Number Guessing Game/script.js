const attemptsLeftHTML = document.querySelector('.attempts-left-js')
const form = document.querySelector('.form-js')
const submitBtn = document.querySelector(".submit-btn-js");
const messageHTML = document.querySelector('.message-js')
const guessHistoryHTML = document.querySelector('.guess-history-js')
const restartGameBtn = document.querySelector('.restart-game-btn-js')


let attemptsLeft = 10
let randomNumber = generateRandomNumber()

updateAttemptsLeft(attemptsLeft)

form.addEventListener("submit", (event) => {
  event.preventDefault();
  updateAttemptsLeft(--attemptsLeft)
  const formData = new FormData(form);
  const guess = formData.get("guess");
  const userGuess = Number(guess);
  form.reset()
  checkResult(userGuess)
});

restartGameBtn.addEventListener('click', () => {
    attemptsLeft = 10
    updateAttemptsLeft(attemptsLeft);
    messageHTML.textContent = ''
    guessHistoryHTML.textContent = 'NA'
    randomNumber = generateRandomNumber();
    submitBtn.disabled = false
})  


function checkResult(userGuess){
    showGuessHistory(userGuess);
    if(userGuess === randomNumber){
        showMessage('You won.')
        submitBtn.disabled = true
        return
    }
    if(attemptsLeft === 0){
        showMessage(`You lost. Correct number was ${randomNumber}`)
        submitBtn.disabled = true;
        return
    }
    if(userGuess > randomNumber){
        showMessage('Guess a lower number')
    }else{
        showMessage('Guess a higher number')
    }
}

function updateAttemptsLeft(attemptsLeft){
    attemptsLeftHTML.textContent = `${attemptsLeft}`;
}

function showMessage(message){
    messageHTML.textContent = message
}

function showGuessHistory(userGuess){
    if(guessHistoryHTML.textContent === 'NA'){
        guessHistoryHTML.textContent = userGuess;
        return
    }
    guessHistoryHTML.textContent += `, ${userGuess}`
}

function generateRandomNumber(){
    return Math.floor(Math.random() * 100) + 1;
}