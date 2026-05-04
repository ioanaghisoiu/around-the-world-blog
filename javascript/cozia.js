document.addEventListener("DOMContentLoaded", () => {
    // 1. Selectăm elementele (Manevrare DOM după Selector CSS și ID)
    const paragraf = document.querySelector(".text1");
    const buton = document.getElementById("btn-culoare");

    // Verificăm dacă elementele există
    if (paragraf && buton) {
        
        // 2. Adăugăm evenimentul de click
        buton.addEventListener("click", () => {
            
            // 3. Alegem aleatoriu între 0 și 1 (Folosirea clasei Math)
            const varianta = Math.floor(Math.random() * 2);

            // 4. Modificarea stilului elementului în funcție de variantă
            if (varianta === 0) {
                paragraf.style.color = "black";
            } else {
                paragraf.style.color = "red";
            }

            // Afișăm în consolă ce s-a întâmplat (Metoda String)
            console.log("Culoarea a fost schimbată în: " + paragraf.style.color.toUpperCase());
        });
    }
});