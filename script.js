
const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");
const shapeSelect = document.getElementById("shape");

let startX, startY;
let isDrawing = false;

canvas.addEventListener("mousedown", function(event) {
    const rect = canvas.getBoundingClientRect();

    startX = event.clientX - rect.left;
    startY = event.clientY - rect.top;

    isDrawing = true;
});

canvas.addEventListener("mouseup", function(event) {
    if (!isDrawing) return;

    const rect = canvas.getBoundingClientRect();

    let endX = event.clientX - rect.left;
    let endY = event.clientY - rect.top;

    let shape = shapeSelect.value;

    ctx.beginPath();

    if (shape === "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
    }

    else if (shape === "rectangle") {
        ctx.strokeRect(
            startX,
            startY,
            endX - startX,
            endY - startY
        );
    }

    else if (shape === "circle") {
        let radius = Math.sqrt(
            Math.pow(endX - startX, 2) +
            Math.pow(endY - startY, 2)
        );

        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }

    isDrawing = false;
});

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}
