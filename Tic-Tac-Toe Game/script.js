// ----- Storing element reference -----

const mainDiv = document.querySelector('.main-div-js')
const gameBoard = document.querySelector('.game-board-js')
const buttons = gameBoard.querySelectorAll('button')
const winningLine = gameBoard.querySelector('.winning-line-js')
const resetBtn = document.querySelector('.reset-game-btn-js')
const message = document.querySelector('.message-js')


// ----- Variables for game logic -----

const winningPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [6, 4, 2]
]
const linePosition = {
    '0,1,2': 'row-1',
    '3,4,5': 'row-2',
    '6,7,8': 'row-3',
    '0,3,6': 'col-1',
    '1,4,7': 'col-2',
    '2,5,8': 'col-3',
    '0,4,8': 'diag-1',
    '6,4,2': 'diag-2',
}

const moves = Array(9).fill(null)
let gameOver = false
let aiThinking = false
let moveX = true // moveX tells if the current chance to play is of player X (if true) or player O (if false)
let movesPlayed = 0
let controller // variable to remove event listeners
let aiMark // variable that tells AI got 'x' or 'o'
let playerMark


// ----- Code for selecting the game mode in which user wants to play - Single Player(AI)/MultiPlayer(Local) -----

gameMode()

function generateGameModeHTML(){
    gameModeHTML = `
        <div class="game-mode-div">
            <h2>Select Game Mode:-</h2>
            <div class="game-mode game-mode-js">
                <button class="game-func-btn" id="1">Single-player (AI)</button>
                <button class="game-func-btn" id="2">Two-player (local)</button>
            </div>
        </div>
    `
    mainDiv.insertAdjacentHTML('beforebegin', gameModeHTML)
}

function removeGameModeHTML(){
    mainDiv.previousElementSibling.remove()
}

function gameMode(){
    generateGameModeHTML()
    const GameModeDiv = document.querySelector('.game-mode-js')

    GameModeDiv.addEventListener('click', (e) => {
        if(e.target.matches('button')){
            removeGameModeHTML()
            mainDiv.classList.remove('hide')
            e.target.id === '1' ? singlePlayerGame() : twoplayerGame() // id = 1 = single player game, id = 2 = two player game
        }
    })
}


// ----- If user selected Single Player(AI) -----

function singlePlayerGame(){
    controller = new AbortController()
    firstMove()
    gameBoard.addEventListener('click', (e) => {
        if(!aiThinking){
            handlePlayerMove(e.target)
            if(!gameOver){
                aiThinking = true
                message.textContent = 'AI turn'
                callAi()
            }
        }
    }, {signal: controller.signal})
}

// Who will play the first move - AI or player
function firstMove(){
    const move = Math.floor(Math.random() * 2) + 1
    if(move === 1){
        aiMark = 'x'
        playerMark = 'o'
        aiThinking = true
        message.textContent = 'AI got to play the first Chance!!!!'
        callAi()
    }else{
        aiMark = 'o'
        playerMark = 'x'
        aiThinking = false
        message.textContent = 'You got to play the first Chance!!!!'
    }
}

// AI Thinking Code (AI choosing his move)
function callAi(){
    setTimeout(() => aiMove(), 1500) // timeout to show AI thinking before making move 
}

function aiMove(){
    const id = getBestMove()
    const button = gameBoard.querySelector(`[id='${id}']`)
    handlePlayerMove(button)
    if(!gameOver){
        aiThinking = false
        message.textContent = 'Your Turn'
    }
}

function emptyCell(){
    const emptyCells = []
    moves.forEach((cell, index) => {
        if(cell === null){
            emptyCells.push(index)
        }
    })
    const index = Math.floor(Math.random() * emptyCells.length)
    return emptyCells[index]
}

function findWinningMove(player){
    for(const pattern of winningPattern){
        const [a, b, c] = pattern
        const values = [moves[a], moves[b], moves[c]]
        if(
            values.filter(value => value === player).length === 2 &&
            values.includes(null)
        ){
            return pattern[values.indexOf(null)]
        }
    }
    return null
}

function getBestMove(){
    let move = findWinningMove(aiMark)
    if(move !== null) return move

    move = findWinningMove(playerMark) 
    if(move !== null) return move 

    if(moves[4] === null) return 4

    move = availableCorner()
    if(move) return move

    return emptyCell()
}

function availableCorner(){
    const corners = [0, 2, 6, 8]
    const emptyCorners = corners.filter(index => moves[index] === null)
    if(emptyCorners.length > 0){
        return emptyCorners[Math.floor(Math.random() * emptyCorners.length)]
    }else{
        return null
    }
}


// ----- If user selected Two Player -----

function twoplayerGame(){
    controller = new AbortController()
    gameBoard.addEventListener('click', (e) => {
        handlePlayerMove(e.target)
    }, {signal: controller.signal})
}


// ----- Handling move made by player/AI ----- 

function handlePlayerMove(button){
    if(moves[button.id] !== null || gameOver){
        return
    }
    movesPlayed++
    button.textContent = moveX === true ? 'x' : 'o'
    moveX = !moveX
    moves[button.id] = button.textContent
    if(movesPlayed >= 5){
        checkWinner()
        if(gameOver) return
    }
    if(movesPlayed === 9){
        message.textContent = 'The Match Ended In A Draw!!!!' 
        gameOver = true
    }
}


// ----- Checking for a winner ----- 

function checkWinner(){
    const pattern = winningPattern.find((pattern) => {
        const [a, b, c] = pattern
        return moves[a] && moves[a] === moves[b] && moves[b] === moves[c]
    })
    
    if(pattern){
        showWinningLine(pattern)
        const index = pattern[0]
        message.textContent = `Player ${moves[index].toUpperCase()} Won The Game`
        gameOver = true
    }
}

function showWinningLine(pattern){
    winningLine.classList.add('show', linePosition[pattern.join(',')])
}


// ----- Reset game -----

resetBtn.addEventListener('click', () => {
    controller.abort()
    moves.fill(null)
    moveX = true
    movesPlayed = 0
    buttons.forEach((button) => {
        button.textContent = ''
    })
    winningLine.className = ''
    winningLine.classList.add('winning-line', 'winning-line-js')
    message.textContent = ''
    gameOver = false
    aiThinking = false
    mainDiv.classList.add('hide')
    gameMode()
})