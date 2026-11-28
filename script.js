const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });
const drawBtn = document.getElementById("drawBtn");
const eraseBtn = document.getElementById("eraseBtn");
const undoBtn = document.getElementById("undoBtn");
const clearBtn = document.getElementById("clearBtn");
const sizeInput = document.getElementById("size");
const colorInput = document.getElementById("color");
let mode = "draw";
let isDrawing = false;
let lastX = 0;
let lastY = 0;
const history = [];
const MAX_HISTORY = 30;
ctx.lineCap = "round";
ctx.lineJoin = "round";
function changeMode(newMode) {
    mode = newMode;
    drawBtn.classList.toggle("active", mode === "draw");
    eraseBtn.classList.toggle("active", mode === "erase");
}
function saveCanvas() {
    history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (history.length > MAX_HISTORY) {
        history.shift();
    }
}
function undo() {
    if (history.length === 0) {
        return;
    }
    ctx.putImageData(history.pop(), 0, 0);
}
function clean() {
    saveCanvas();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}
function setBrush() {
    ctx.lineWidth = Number(sizeInput.value);
    if (mode === "erase") {
        ctx.globalCompositeOperation = "destination-out";
    } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = colorInput.value;
    }
}
function start(event) {
    saveCanvas();
    isDrawing = true;
    lastX = event.offsetX;
    lastY = event.offsetY;
    setBrush();
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(lastX, lastY);
    ctx.stroke();
}
function draw(event) {
    if (!isDrawing) {
        return;
    }
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(event.offsetX, event.offsetY);
    ctx.stroke();
    lastX = event.offsetX;
    lastY = event.offsetY;
}
function stop() {
    isDrawing = false;
}
function onKey(event) {
    const key = event.key.toLowerCase();
    if (event.ctrlKey || event.metaKey) {
        if (key === "z") {
            event.preventDefault();
            undo();
        }
        return;
    }
    if (key === "d") {
        changeMode("draw");
    } else if (key === "e") {
        changeMode("erase");
    } else if (key === "c") {
        clean();
    }
}
canvas.addEventListener("mousedown", start);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", stop);
canvas.addEventListener("mouseleave", stop);
drawBtn.addEventListener("click", () => changeMode("draw"));
eraseBtn.addEventListener("click", () => changeMode("erase"));
undoBtn.addEventListener("click", undo);
clearBtn.addEventListener("click", clean);
document.addEventListener("keydown", onKey);