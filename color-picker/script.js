document.getElementById("colorInput").addEventListener("input", (event) => {
    //get selected color from input
    let selectedColor = event.target.value;

    //update the color text
    document.getElementById("color-code").textContent = selectedColor;

    //update the background color of the display color
    document.getElementById("colorDisplay").style.backgroundColor = selectedColor;
})