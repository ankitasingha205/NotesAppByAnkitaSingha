const addBtn = document.querySelector(".add-btn");
const cancelBtn = document.querySelector(".cancel-btn");
const textarea = document.querySelector(".container textarea");
const noteList = document.querySelector(".notelist");
const searchInput = document.querySelector("#header input");

// Load notes from localStorage
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Save to localStorage
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Render Notes
function renderNotes(filter = "") {
    noteList.innerHTML = "";

    notes.forEach((note, index) => {
        if (!note.toLowerCase().includes(filter.toLowerCase())) return;

        const div = document.createElement("div");
        div.classList.add("list");

        div.innerHTML = `
            <h3>Note${index + 1}</h3>
            <textarea disabled>${note}</textarea>
            <div class="listbtn">
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

        // Edit button
        const editBtn = div.querySelector(".edit");
        const textArea = div.querySelector("textarea");

        editBtn.addEventListener("click", () => {
            if (textArea.disabled) {
                textArea.disabled = false;
                editBtn.textContent = "Save";
            } else {
                textArea.disabled = true;
                notes[index] = textArea.value;
                saveNotes();
                editBtn.textContent = "Edit";
            }
        });

        // Delete button
        const deleteBtn = div.querySelector(".delete");
        deleteBtn.addEventListener("click", () => {
            notes.splice(index, 1);
            saveNotes();
            renderNotes(searchInput.value);
        });

        noteList.appendChild(div);
    });
}

// Add Note
addBtn.addEventListener("click", () => {
    const value = textarea.value.trim();

    if (value === "") {
        alert("Write something!");
        return;
    }

    notes.push(value);
    saveNotes();
    textarea.value = "";
    renderNotes();
});

// Cancel Button
cancelBtn.addEventListener("click", () => {
    textarea.value = "";
});

// Search Function
searchInput.addEventListener("input", () => {
    renderNotes(searchInput.value);
});

// Initial Load
renderNotes();