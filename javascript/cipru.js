//13



document.addEventListener("DOMContentLoaded", () => {
    const paragraf = document.querySelector(".text1");
    const buton = document.getElementById("btn-culoare");
    const containerParinte = document.querySelector(".text-container1");

    if (paragraf && buton) {
        
        // stopPropagation
        
        containerParinte.addEventListener("click", function(event) {
            console.log("Click pe containerul părinte (currentTarget):", event.currentTarget.className);
            this.classList.toggle("highlight-section"); // Folosire classList
        });

        buton.addEventListener("click", (event) => {
            // oprim propagarea ca sa nu schimbe  tot containerului 
            event.stopPropagation(); 
            
            // getComputedStyle 
            // citim culoarea din travel.css ca sa schimbam culoarea paragrafului
            const stilCalculat = window.getComputedStyle(paragraf);
            const culoareActuala = stilCalculat.color; // Aceasta va fi în format RGB

            console.log("Culoarea detectată prin getComputedStyle:", culoareActuala);

            
            if (culoareActuala === "rgb(13, 17, 19)") {
                paragraf.style.color = "red";
                console.log("Am schimbat în: ROȘU");
            } else {
                paragraf.style.color = "#0D1113"; 
                console.log("Am schimbat în: NEGRU");
            }

            
            console.log("Elementul apăsat (target):", event.target.tagName);
        });
    }
});