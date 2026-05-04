let homeScore = 0

let guestScore = 0

console.log(homeScore)
console.log(guestScore)

let homeScoreEl = document.getElementById("score-text-Home")

let guestScoreEl = document.getElementById("score-text-Guest")

function plusOneHome(){
    homeScore += 1
    homeScoreEl.textContent = homeScore
}
function plusTwoHome(){
    homeScore += 2
    homeScoreEl.textContent = homeScore
}
function plusThreeHome(){
    homeScore += 3
    homeScoreEl.textContent = homeScore
}

function plusOneGuest(){
    guestScore += 1
    guestScoreEl.textContent = guestScore
}
function plusTwoGuest(){
    guestScore += 2
    guestScoreEl.textContent = guestScore
}
function plusThreeGuest(){
    guestScore += 3
    guestScoreEl.textContent = guestScore
}