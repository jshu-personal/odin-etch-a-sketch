// Run on start
const gridContainer = document.querySelector("#grid-container");
const startingGridSize = 16;
let currentColor = 'black';
addGrid(startingGridSize);


resizeButton = document.querySelector("#resize-grid-button");
resizeButton.addEventListener("click", resizeGrid);
rainbowButton = document.querySelector("#rainbow-button");
rainbowButton.addEventListener("click", rainbowGrid);

function rainbowGrid() {
    currentColor = 'rainbow';
}

function resizeGrid() {
    gridSize = promptResizeGrid();
    if (!gridSize) return; // Exit if invalid
    removeGrid();
    addGrid(gridSize);
}

function promptResizeGrid() {
    const maxSize = 100;
    let gridSize;
    gridSize = Number(prompt("Enter the size of the grid:"))
    if (gridSize > 0 && gridSize <= maxSize) {
        return gridSize;
    }
    else {
        alert(`Invalid size (must be between 1 and ${maxSize}). Try again.`);
        return null;
    }
}

function removeGrid() {
    while (gridContainer.firstChild) {
        gridContainer.removeChild(gridContainer.lastChild);
    }
}

function fillDiv(){
    if (currentColor === 'rainbow') {
        const red = Math.floor(Math.random() * 256);
        const green = Math.floor(Math.random() * 256);
        const blue = Math.floor(Math.random() * 256);
        this.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
        return;
    }
    this.style.backgroundColor = currentColor;
}

function addGrid(gridSize) {
    for (let i=0;i<gridSize;i++) {
        const rowDiv = document.createElement("div");
        rowDiv.classList.add("grid-row");
        for (let j=0; j<gridSize; j++) {
            const squareDiv = document.createElement("div");
            squareDiv.classList.add("grid-cell");
            rowDiv.appendChild(squareDiv);
        }
        gridContainer.appendChild(rowDiv);
    }

    const squareDivs = document.querySelectorAll(".grid-cell");
    squareDivs.forEach((squareDiv) => {
        squareDiv.addEventListener("mouseenter", fillDiv)
    })
}
