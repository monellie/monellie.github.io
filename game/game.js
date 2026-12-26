// console.log("hiya") // test
let count = 0

// this is so I can refer to the canvas in the html file
const canvas = document.getElementById("game")
const score = document.getElementById("score")
const timeDisplay = document.getElementById("time")

// this creates a "pen", which I believe will help me create my shapes
const pen = canvas.getContext("2d")



// Location settings
let xSq = 360
let ySq = 360

// the 'def' of js is "function"
function squareDraw(x, y) {
    // should prob clear old values aswell
    pen.clearRect(0, 0, 400, 400)

    pen.fillStyle = "#ffd5c2"

    // fillRect is what does the drawing, using my pen settings
    score.textContent = "Score: " + count
    pen.fillRect(x, y, 40, 40)

}

function correctClick(e) {
    let xVal = e.offsetX
    let yVal = e.offsetY
    if (xVal >= xSq && xVal < xSq + 40 && yVal >= ySq && yVal < ySq + 40) {
        count += 1
        moveSquare()
    }
}

function moveSquare(){
    xSq = Math.ceil(Math.random() * 360)
    ySq = Math.ceil(Math.random() * 360)
    squareDraw(xSq, ySq)
}

let time = 30
function timer() {
    timeDisplay.textContent = "Time: " + time
    if (time == 0) {
        clearInterval(times)
        timeDisplay.textContent += ".  GAME OVER"
    }
    time -= 1
}

const times = setInterval(timer, 1000)

moveSquare(xSq, ySq) // first call !!

// event listener calls a function based on if its assigned event has happened
canvas.addEventListener("click", correctClick)