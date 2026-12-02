const gridContainer = document.querySelector("#grid-container");
const resizeButton = document.querySelector("#resize-btn");
const clearButton = document.querySelector("#clear-btn");

const MAX_GRID_SIZE = 100;
let currentGridSize = 16;

function drawSquare(square) {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);

    const darkness = Number(square.dataset.darkness);

    square.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
    square.style.opacity = Math.max(0, 1 - darkness * 0.1);

    if (darkness < 10) {
        square.dataset.darkness = darkness + 1;
    }
}

function createGrid(size) {
    currentGridSize = size;
    gridContainer.replaceChildren();

    for (let row = 0; row < size; row++) {
        const gridRow = document.createElement("div");
        gridRow.classList.add("grid-row");

        for (let column = 0; column < size; column++) {
            const square = document.createElement("div");
            square.classList.add("grid-square");

            square.dataset.darkness = "0";

            square.addEventListener("mousedown", (event) => {
                if (event.button === 0) {
                    drawSquare(square);
                }
            });

            square.addEventListener("mouseenter", (event) => {
                if (event.buttons === 1) {
                    drawSquare(square);
                }
            });

            gridRow.appendChild(square);
        }

        gridContainer.appendChild(gridRow);
    }
}

resizeButton.addEventListener("click", () => {
    const input = prompt(
        "Enter the number of squares per side (1-100):"
    );

    if (input === null || input.trim() === "") {
        return;
    }

    const size = Number(input);

    if (!Number.isInteger(size) || size < 1 || size > MAX_GRID_SIZE) {
        alert("Please enter a whole number between 1 and 100.");
        return;
    }

    createGrid(size);
});

clearButton.addEventListener("click", () => {
    createGrid(currentGridSize);
});

gridContainer.addEventListener("dragstart", (event) => {
    event.preventDefault();
});

createGrid(16);
