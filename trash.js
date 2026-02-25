// ================= TRASH SYSTEM =================

let trash = JSON.parse(localStorage.getItem("trash")) || [];

function saveTrash(){
    localStorage.setItem("trash", JSON.stringify(trash));
}

// Eski deleteNote ni override qilamiz (kodga tegmaymiz)
window.deleteNote = function(id){

    const noteIndex = notes.findIndex(n => n.id === id);
    if(noteIndex === -1) return;

    const deletedNote = notes[noteIndex];

    // Trashga qo'shamiz
    trash.unshift(deletedNote);
    saveTrash();

    // Asosiy ro'yxatdan o'chiramiz
    notes.splice(noteIndex, 1);
    saveNotes();
    renderNotes();

    showUndo(deletedNote);
};

// UNDO message
function showUndo(note){

    const undoBar = document.createElement("div");
    undoBar.innerHTML = `
        <div style="
            position:fixed;
            bottom:20px;
            left:50%;
            transform:translateX(-50%);
            background:#333;
            color:#fff;
            padding:12px 20px;
            border-radius:6px;
            z-index:9999;
        ">
            🗑 Zametka o‘chirildi 
            <button id="undoBtn" style="
                margin-left:10px;
                padding:5px 10px;
                cursor:pointer;
            ">UNDO</button>
        </div>
    `;

    document.body.appendChild(undoBar);

    document.getElementById("undoBtn").onclick = ()=>{
        notes.unshift(note);
        saveNotes();

        trash = trash.filter(t => t.id !== note.id);
        saveTrash();

        renderNotes();
        undoBar.remove();
    };

    setTimeout(()=>{
        undoBar.remove();
    }, 5000);
}


// ================= TRASH PANEL =================

// Headerga Trash tugma qo'shamiz
const header = document.querySelector("header");

const trashBtn = document.createElement("button");
trashBtn.innerText = "🗑 Trash";
trashBtn.onclick = openTrash;

header.appendChild(trashBtn);


function openTrash(){

    const overlay = document.createElement("div");
    overlay.style = `
        position:fixed;
        inset:0;
        background:rgba(0,0,0,0.6);
        overflow:auto;
        z-index:9999;
        padding:40px;
    `;

    let content = `
        <div style="background:#fff;padding:20px;border-radius:8px;max-width:700px;margin:auto;">
        <h2>🗑 O‘chirilganlar</h2>
    `;

    if(trash.length === 0){
        content += "<p>Trash bo‘sh.</p>";
    } else {
        trash.forEach(note=>{
            content += `
                <div style="border:1px solid #ccc;padding:10px;margin-top:10px;">
                    <p>${note.text}</p>
                    <small>${note.date}</small><br>
                    <button onclick="restoreNote(${note.id})">♻ Restore</button>
                    <button onclick="permanentDelete(${note.id})">❌ Delete Forever</button>
                </div>
            `;
        });
    }

    content += `<br><button onclick="this.closest('div').parentElement.remove()">Yopish</button></div>`;

    overlay.innerHTML = content;
    document.body.appendChild(overlay);
}


// Restore
window.restoreNote = function(id){

    const note = trash.find(t => t.id === id);
    if(!note) return;

    notes.unshift(note);
    saveNotes();

    trash = trash.filter(t => t.id !== id);
    saveTrash();

    renderNotes();
    openTrash();
};


// Permanent delete
window.permanentDelete = function(id){
    trash = trash.filter(t => t.id !== id);
    saveTrash();
    openTrash();
};