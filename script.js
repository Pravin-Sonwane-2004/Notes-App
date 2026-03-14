const noteadd = document.querySelector("#note");
const list = document.getElementById("notesList");
const add = document.getElementById("add-note");

add.addEventListener("click", addnote);

function addnote() {

    const takeNote = noteadd.value;

    if (takeNote === "") {
        alert("Please enter a note");
        return;
    }

    const li = document.createElement("li");
    li.textContent = takeNote;
    li.style.marginBottom = "10px"; // Adds space between notes

    li.style.gap = 20;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.backgroundColor = "red";
    deleteBtn.style.color = "white";
    deleteBtn.style.marginLeft = "auto"; // This will now work!


    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(deleteBtn);

    list.appendChild(li);

    noteadd.value = "";
}