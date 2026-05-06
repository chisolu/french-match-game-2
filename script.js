let level = 1;
let score = 0;
let currentNumber;
let showWord ;

// level limits
function levelMax() {
    if (level === 1) return 10;
    if (level === 2) return 20;
    if (level === 3) return 50;
    return 100;
}

function toFrench(n) {
    const ones = [
    "", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze",
     "douze", "treize", "quatorze", "quinze", "treize", "quatorze", "quinze",
      "seize"
 ];


if(n <= 16) return ones[n];
if(n < 20) return "dix-" + ones[n - 10];

if(n < 70) {
    const tens = [ "", "", "vingt", "trente", "quarante", "cinquante", "soixante"];
let t = Math.floor( n / 10);
let o = n % 10;
return o === 0 ? tens[t] : tens[t] + "-" + ones[o];
}

if(n < 80) return "soixante-" + toFrench(n - 60);
return "quatre-vingt-" + toFrench(n - 80);

}

// show next question
function  nextQuestion() {
    currentNumber = Math.floor(Math.random() * levelMax()) + 1;
    showWord = Math.random() < 0.5;

    document.getElementById("question").innerText = 
    showWord ? toFrench(currentNumber) : currentNumber;
    
    document.getElementById("answer").value = "";
    document.getElementById("message").innerText = "";
}

// check user answer
function checkAnswer() {
const input = document.getElementById("answer").value.trim().toLowerCase();
if(!input) return;

const correct = showWord
 ? String(currentNumber)
 : toFrench(currentNumber);

// const message = document.getElementById("message");

if (input === correct) {
    score++;
    if (score === 30)  level = 4;
    else if (score >= 20) level = 3;
    else if (score >= 10) level  = 2;

    // document.getElementById("message").className = "success"; 
    document.getElementById("answer").value = "";
    nextQuestion()
    document.getElementById("message").textContent = "correct ✔ 👍 🎉"; 
    message.style.color = "green"
} else {
    document.getElementById("message").innerText = `wrong ❌ 😜 correct answer is ${correct}`; 
    document.getElementById("message").className = "error"; 
    message.style.color = "red"
}
    document.getElementById("score").innerText = score; 
    document.getElementById("level").innerText = level; 

    // setTimeout(nextQuestion, 2000);
}

// start game
nextQuestion();