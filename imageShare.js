// ================= SHARE AS IMAGE =================

function shareAsImage(noteDiv){

    html2canvas(noteDiv).then(canvas=>{
        const link = document.createElement("a");
        link.download = "pro-zametka.png";
        link.href = canvas.toDataURL();
        link.click();
    });

}


// Renderdan keyin Image tugma qo‘shamiz
const observer2 = new MutationObserver(()=>{
    document.querySelectorAll(".note").forEach(noteDiv=>{

        if(noteDiv.querySelector(".image-added")) return;

        const btnContainer = noteDiv.querySelector(".note-buttons");

        const imageBtn = document.createElement("button");
        imageBtn.innerText = "🖼";
        imageBtn.onclick = ()=>shareAsImage(noteDiv);

        imageBtn.classList.add("image-added");

        btnContainer.appendChild(imageBtn);
    });
});

observer2.observe(document.getElementById("notesContainer"), {
    childList:true,
    subtree:true
});