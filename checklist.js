// ================= CHECKLIST MODE =================

// renderNotes() ga tegmasdan ishlash uchun observer ishlatamiz
const checklistObserver = new MutationObserver(()=>{
    document.querySelectorAll(".note").forEach(noteDiv=>{

        if(noteDiv.dataset.checklistAdded) return; // faqat 1 marta qo‘shish
        const noteId = noteDiv.querySelector(".note-buttons")?.dataset.noteId || null;
        const noteObj = notes.find(n => n.id === noteId);
        if(!noteObj) return;

        // Agar note checklist bo‘lsa
        if(noteObj.checklist && Array.isArray(noteObj.checklist)){
            const p = noteDiv.querySelector("p");
            p.innerHTML = noteObj.checklist.map(item=>{
                return `<label style="display:block"><input type="checkbox" ${item.checked ? "checked" : ""}> ${item.text}</label>`;
            }).join("");
        }

        noteDiv.dataset.checklistAdded = true;
    });
});

checklistObserver.observe(document.getElementById("notesContainer"), {
    childList:true,
    subtree:true
});

// Qo‘shish vaqtida prompt bilan so‘rash
const originalAdd = addNoteBtn.onclick;

addNoteBtn.onclick = ()=>{
    const text = noteInput.value.trim();
    if(text==="") return;

    const makeChecklist = confirm("📋 Bu note checklist bo‘lsinmi?");

    const newNote = {
        id: Date.now(),
        text: text,
        date: new Date().toLocaleString(),
        pinned:false,
        color: colorPicker.value,
        checklist: makeChecklist ? [{text: text, checked:false}] : null
    };

    notes.unshift(newNote);
    saveNotes();
    noteInput.value = "";

    renderNotes();
};