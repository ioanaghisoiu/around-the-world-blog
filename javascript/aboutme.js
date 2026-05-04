document.addEventListener("DOMContentLoaded", () => {
    
    const paragrafe = document.querySelectorAll("p"); // toate paragrafele devin mov cu ajutorul unui array
    paragrafe.forEach(p => {
        p.style.color = " purple  "; 
    });

    // am creat elementul
    const alerta = document.createElement("div");
    
   
    alerta.innerText = "Hello! This is me! ✨";
    
    
    alerta.style.cssText = `
        position: fixed; 
        top: 20px; 
        right: 20px; 
        background: #FFD700; 
        padding: 15px; 
        border-radius: 8px; 
        z-index: 1000; 
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        font-family: sans-serif;
    `;
    
    document.body.appendChild(alerta); // am pus elementul in pagina

    
    
    setTimeout(() => {
        alerta.remove();
    }, 3500);
// retinem ora la care am deschis pagina si o afisam in subsolul paginii
   
    const acum = new Date();
    
    
    const oraVizitei = acum.toLocaleTimeString(); 

    
    localStorage.setItem("ultimaAccesare", oraVizitei);

    
    const footerText = document.querySelector(".footer-text");
    
    if (footerText) {
       
        footerText.innerHTML += `<br><span 
        style="font-size: 1.5rem; 
        color: #B7C7D8;">
            Pagina a fost încărcată la ora: ${localStorage.getItem("ultimaAccesare")}</span>`;
    }

    
});