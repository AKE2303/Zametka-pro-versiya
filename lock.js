// ================= APP LOCK =================

(function(){

    const savedPassword = localStorage.getItem("appLockPassword");

    // Agar hali parol o‘rnatilmagan bo‘lsa — birinchi marta so‘raymiz
    if(!savedPassword){
        const newPass = prompt("🔐 Yangi parol o‘rnating:");
        if(newPass){
            localStorage.setItem("appLockPassword", newPass);
            alert("✅ Parol saqlandi!");
        }
        return;
    }

    // Overlay yaratamiz
    const overlay = document.createElement("div");
    overlay.style = `
        position:fixed;
        inset:0;
        background:#111;
        display:flex;
        justify-content:center;
        align-items:center;
        z-index:99999;
        color:white;
        flex-direction:column;
    `;

    overlay.innerHTML = `
        <h2>🔐 App Lock</h2>
        <input type="password" id="unlockInput" placeholder="Parol kiriting"
            style="padding:10px;margin-top:15px;">
        <button id="unlockBtn" style="margin-top:10px;padding:8px 20px;">
            Ochish
        </button>
    `;

    document.body.appendChild(overlay);

    document.getElementById("unlockBtn").onclick = ()=>{
        const input = document.getElementById("unlockInput").value;
        if(input === savedPassword){
            overlay.remove();
        } else {
            alert("❌ Noto‘g‘ri parol");
        }
    };

})();