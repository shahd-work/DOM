let button = document.getElementById('change-color-btn');
let colorBox = document.getElementById('color-box');
function getRandomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}

button.addEventListener('click', function() {
    colorBox.style.backgroundColor = getRandomColor();
});
