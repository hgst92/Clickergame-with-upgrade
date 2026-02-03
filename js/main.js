

let score = 0
let clickValue = 1
let upgradeCost = 25
let level = 1
let autoPoints = 0
let autoCost = 25


const scoreEl = document.getElementById("score-el")
const upgradeEl = document.getElementById("upgrade-el")
const clickValueEl = document.getElementById("clickvalue-el")
const autoEl = document.getElementById("auto-el")
const levelEl = document.getElementById("level-el")
const autoCostEl = document.getElementById("autocost-el")

function updateScreen() {
    scoreEl.textContent = score
    upgradeEl.textContent = upgradeCost
    clickValueEl.textContent = clickValue

    levelEl.textContent = level 

    autoEl.textContent = autoPoints 
    autoCostEl.textContent = autoCost 
}

function addPoint() {
    score += clickValue
    updateScreen()
}

function upgrade() {
    console.log("Upgrade clcked")
    if (score>= upgradeCost) {
        score -= upgradeCost
        clickValue += 1
        upgradeCost += 10
        level += 1
        updateScreen()
    } else {
        alert("Du har ikke nok poeng!")
    }
}

function buyAutoClicker() {
    if (score >= autoCost) {
        score -= autoCost
        autoPoints += 1
        autoCost += 25
        updateScreen()
    } else {
        alert("Du har ikke nok poeng til auto-clicker!")
    }
}

setInterval(function() {
    score += autoPoints
    updateScreen()
}, 1000)

updateScreen()

