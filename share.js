// ================= UNIVERSAL SHARE FEATURE =================

// Copy function
function copyNote(text){
    navigator.clipboard.writeText(text).then(()=>{
        alert("📋 Nusxa olindi!");
    });
}

// Universal Share
function shareNote(text){

    // Agar browser Web Share API qo'llasa
    if(navigator.share){
        navigator.share({
            title: "Pro Zametka",
            text: text,
            url: window.location.href
        }).catch(()=>{});
    } else {
        // Fallback (agar desktop bo'lsa)
        const shareUrl = "https://wa.me/?text=" + encodeURIComponent(text);
        window.open(shareUrl, "_blank");
    }
}


// Renderdan keyin tugmalar qo'shish
const observer = new MutationObserver(()=>{
    document.querySelectorAll(".note").forEach(noteDiv=>{

        if(noteDiv.querySelector(".share-added")) return;

        const text = noteDiv.querySelector("p").innerText;
        const btnContainer = noteDiv.querySelector(".note-buttons");

        // Copy button
        const copyBtn = document.createElement("button");
        copyBtn.innerText = "📋";
        copyBtn.onclick = ()=>copyNote(text);

        // Universal Share button
        const shareBtn = document.createElement("button");
        shareBtn.innerText = "📤";
        shareBtn.onclick = ()=>shareNote(text);

        copyBtn.classList.add("share-added");
        shareBtn.classList.add("share-added");

        btnContainer.appendChild(copyBtn);
        btnContainer.appendChild(shareBtn);
    });
});

observer.observe(document.getElementById("notesContainer"), {
    childList:true,
    subtree:true
});