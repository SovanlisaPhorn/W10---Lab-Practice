 
// Generate a random hexadecimal color
function getRandomHexColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}


// When clicking on the RANDOM COLOR button:
// -	Generate a random color
// -	Set the body background color with this color
// -	Set the color label with the value of this color
 
const button = document.querySelector('button');
const resultColor = document.getElementById('result-color');
const body = document.body;

function getRandomHexColor() {
    const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
    return `#${hex.toUpperCase()}`;
}

button.addEventListener('click', () => {
    const color = getRandomHexColor();
    body.style.backgroundColor = color;
    resultColor.textContent = color;
});
