//get element from he Dom

const canvas =document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const btnBrush = document.getElementById("brush");
const btnEraser = document.getElementById("eraser");
const btnClear = document.getElementById("clear");
const colorPicker = document.getElementById("colorPicker");

//set canvas 

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

//variable to store ogf the tools
let painting = false;
let erasing = false;
let currentColor = "#000000";
let lineWidth = 5;

//function to startPainting

function startPosition(e){
    painting = true; 
    draw(e); //function to draw
}

//function endPainting
function endPosition(){
    painting = false;
    ctx.beginPath(); //memulai path baru
}

//function to draw
function draw(e) {
  if (!painting) return;

  const pos = getMousePos(e);

  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";
  ctx.strokeStyle = erasing ? "#fff" : currentColor;

  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
}
function getMousePos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (canvas.width / rect.width),
    y: (e.clientY - rect.top) * (canvas.height / rect.height)
  };
}


 //function to select brush
 function selectBrush(){
    erasing = false;
    btnBrush.classList.add("tool-active");
    btnEraser.classList.remove("tool-active");
 }

 //function to select eraser
 function selectEraser(){
    erasing = true;
    btnBrush.classList.remove("tool-active");
    btnEraser.classList.add("tool-active");
 }

 //function to clear canvas
 function clearCanvas(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
 }


 //function to change color
 function changeColor(e){
    currentColor = e.target.value;
 }

 //add event listener to each tool
 btnBrush.addEventListener("click", selectBrush);
 btnEraser.addEventListener("click", selectEraser);
 btnClear.addEventListener("click", clearCanvas);
 colorPicker.addEventListener("input", changeColor);

 canvas.addEventListener("mousedown", startPosition);
 canvas.addEventListener("mouseup", endPosition);
 canvas.addEventListener("mousemove", draw);