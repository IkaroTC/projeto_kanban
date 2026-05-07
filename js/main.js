const colunas = document.querySelectorAll(".coluna_card");

let draggedCard;

const dragStart = (event) => {
    draggedCard = event.target;
    event.dataTransfer.effectAllowed = "move";
};

const dragOver = (event) => {
    event.preventDefault();
};

const dragEnter = ({ target }) => {
    if (target.classList.contains("coluna_card")) {
        target.classList.add("coluna-highlight");
    }
};

const dragLeave = ({ target }) => {
    target.classList.remove("coluna-highlight");
};

const drop = ({ target }) => {
    if (target.classList.contains("coluna_card")) {
        target.classList.remove("coluna-highlight");
        target.append(draggedCard);
    }
};

const createCard = ({ target }) => {
    if (!target.classList.contains("coluna_card")) return;

    const card = document.createElement("section");

    card.className = "card";
    card.draggable = "true";
    card.contentEditable = "true";

    const colorPicker = document.createElement("input");
    colorPicker.type = "color";
    colorPicker.className = "card-color";
    colorPicker.value = "#a8a4a4";

    colorPicker.addEventListener("input", (e) => {
        card.style.borderColor = e.target.value;
    });

    card.addEventListener("focusout", () => {
        card.contentEditable = "false";
        if (!card.textContent) card.remove();
    });

    card.addEventListener("dragstart", dragStart);
    card.appendChild(colorPicker);
    target.append(card);
    card.focus();
};

colunas.forEach((colunas) => {
    colunas.addEventListener("dragover", dragOver);
    colunas.addEventListener("dragenter", dragEnter);
    colunas.addEventListener("dragleave", dragLeave);
    colunas.addEventListener("drop", drop);
    colunas.addEventListener("dblclick", createCard);
});