const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNote");
const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("searchInput");
const colorPicker = document.getElementById("colorPicker");
const toggleMode = document.getElementById("toggleMode");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let darkMode = localStorage.getItem("darkMode");

if(darkMode === "enabled"){
    document.body.classList.add("dark");
}

toggleMode.onclick = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("darkMode",
        document.body.classList.contains("dark") ? "enabled" : "disabled"
    );
};

function saveNotes(){
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Rangga qarab matnni oq yoki qora qilish
function getTextColor(bgColor){
    let r = parseInt(bgColor.substr(1,2),16);
    let g = parseInt(bgColor.substr(3,2),16);
    let b = parseInt(bgColor.substr(5,2),16);

    let brightness = (r*299 + g*587 + b*114) / 1000;
    return brightness > 155 ? "#000000" : "#ffffff";
}

function renderNotes(){
    notesContainer.innerHTML = "";
    let searchText = searchInput.value.toLowerCase();

    // Professional tartiblash
    let sortedNotes = [...notes].sort((a,b)=>{
        // 1️⃣ Avval pin qilinganlar
        if(a.pinned !== b.pinned){
            return b.pinned - a.pinned;
        }
        // 2️⃣ Keyin eng yangi yuqorida
        return b.id - a.id;
    });

    sortedNotes.forEach((note)=>{
        if(!note.text.toLowerCase().includes(searchText)) return;

        const div = document.createElement("div");
        div.className = "note";
        if(note.pinned) div.classList.add("pinned");

        const textColor = getTextColor(note.color);

        div.style.background = note.color;
        div.style.color = textColor;
        div.style.borderColor = note.color;
        div.style.boxShadow = `0 4px 10px ${note.color}55`;

        div.innerHTML = `
            <div class="note-buttons">
                <button onclick="togglePin(${note.id})">📌</button>
                <button onclick="editNote(${note.id})">✏</button>
                <button onclick="deleteNote(${note.id})">❌</button>
            </div>
            <p>${note.text}</p>
            <small>📅 ${note.date}</small>
        `;

        notesContainer.appendChild(div);
    });
}

addNoteBtn.onclick = ()=>{
    if(noteInput.value.trim()==="") return;

    const newNote = {
        id: Date.now(),
        text: noteInput.value,
        date: new Date().toLocaleString(),
        pinned:false,
        color: colorPicker.value
    };

    notes.unshift(newNote);
    saveNotes();
    noteInput.value="";
    renderNotes();
};

function deleteNote(id){
    notes = notes.filter(note=>note.id!==id);
    saveNotes();
    renderNotes();
}

function editNote(id){
    const note = notes.find(n=>n.id===id);
    const newText = prompt("Tahrirlash:", note.text);
    if(newText!==null){
        note.text = newText;
        note.date = new Date().toLocaleString();
        saveNotes();
        renderNotes();
    }
}

function togglePin(id){
    const note = notes.find(n=>n.id===id);
    note.pinned = !note.pinned;
    saveNotes();
    renderNotes();
}

searchInput.addEventListener("input", renderNotes);

renderNotes();


/* ================= AUTO DARK MODE ================= */

(function autoDarkMode(){
    const hour = new Date().getHours();

    // Agar foydalanuvchi qo'lda o'zgartirmagan bo'lsa
    if(!localStorage.getItem("darkMode")){
        if(hour >= 19 || hour < 6){
            document.body.classList.add("dark");
        }
    }
})();


/* ================= PDF EXPORT ================= */

function downloadPDF(){
    window.print();
}



/* ================= BROWSER NOTIFICATION ================= */

if("Notification" in window){
    Notification.requestPermission();
}

function setReminder(noteText, minutes){
    if(Notification.permission === "granted"){
        setTimeout(()=>{
            new Notification("🔔 Eslatma", {
                body: noteText
            });
        }, minutes * 60000);
    }
}

// Mavjud addNote ni buzmasdan listener qo'shamiz
addNoteBtn.addEventListener("click", function(){
    const minutes = document.getElementById("reminderMinutes").value;
    const text = noteInput.value;

    if(minutes && text.trim() !== ""){
        setReminder(text, minutes);
    }
});