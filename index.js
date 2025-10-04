const notescontainer = document.querySelector(".notes-container");
const createbtn = document.querySelector(".btn");
let notes = document.querySelectorAll(".input-box");

function updateStorage() {
    localStorage.setItem("notes", notescontainer.innerHTML);
}

function showNote() {
    if (localStorage.getItem("notes")) {
        notescontainer.innerHTML = localStorage.getItem("notes");
    }
}

createbtn.addEventListener("click", ()=>{
    let inputbox = document.createElement("p");
    let img = document.createElement("img");
    inputbox.className = "input-box";
    inputbox.setAttribute("contenteditable", "true");
    img.src = "images/delete.png";
    notescontainer.appendChild(inputbox).appendChild(img);

 
})

notescontainer.addEventListener("click", function (e) {
    if (e.target.tagName === "IMG") {
        e.target.parentElement.remove();
        updateStorage();
    }
    else if(e.target.tagName === "P"){
        notes.querySelectorAll(".input-box")
        notes.forEach(nt =>{
            nt.onkeyup = function(){
                updateStorage();
            }
        } 

        )
    }
})

notescontainer.addEventListener("keyup", function (e) {
    if (e.target.classList.contains("input-box")) {
        updateStorage();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        document.execCommand("insertLineBreak"); // ✅ fixed typo
        event.preventDefault();
    }
})
showNote();
