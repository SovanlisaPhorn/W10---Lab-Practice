// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPasserord);

const instructionLabel = document.getElementById("instructionLabel");
 
// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  hide(lostView);
  hide(wonView);
  show(passwordView);
  passwordInput.value = "";
  instructionLabel.textContent = "Please enter the secret code to win the game!";
}

function showWin() {
  hide(wonView);
  hide(lostView);
  show(wonView);  
}
function showLost() {
  hide(passwordView);
  hide(wonView);
  show(lostView);  

 
}

 
let attempts = 0;
const maxAttempts = 3;

function handleCheck() {
  const userCode = parseInt(passwordInput.value);
  if (userCode === SECRET_CODE) {
    showWin();
    attempts = 0;
  } else {
    attempts++;
    if (attempts < maxAttempts) {
      instructionLabel.textContent = `Incorrect code! You have ${maxAttempts - attempts} tries left.`;
      passwordInput.value = "";
    } else {
      showLost();
      attempts = 0;
    }
  }
}

function handleEnterPasserord(event) {
  if (event.key === "Enter") {
    handleCheck();
  }
}
 