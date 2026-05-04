document.addEventListener("DOMContentLoaded", () => {
    // Selectăm părintele (Galeria) - acesta va fi currentTarget
    const gallery = document.querySelector(".gallery");

    if (gallery) {
        gallery.addEventListener("click", function(event) {
            // 1. event.target -> Elementul pe care s-a dat click efectiv (ex: <img>)
            // 2. .closest('.destination') -> Ne asigurăm că am prins div-ul părinte, chiar dacă click-ul a fost pe imagine
            const clickedCard = event.target.closest(".destination");

            // CONDIȚIE: Verificăm dacă click-ul a fost pe o destinație (nu pe spațiul gol dintre ele)
            if (clickedCard) {
                // 3. currentTarget -> Elementul pe care este pus listener-ul (adică .gallery)
                console.log("Eveniment gestionat de părintele:", event.currentTarget.className);

                // 4. classList -> Resetăm alte selecții și adăugăm clasa activă pe cardul apăsat
                const allCards = event.currentTarget.querySelectorAll(".destination");
                allCards.forEach(card => card.classList.remove("selected-dest")); 
                
                clickedCard.classList.add("selected-dest");

                // Identificăm destinația pentru redirecționare
                const destinations = Array.from(allCards);
                const index = destinations.indexOf(clickedCard);

                // Mică întârziere pentru a lăsa utilizatorul să vadă efectul vizual (classList)
                setTimeout(() => {
                    if (index === 0) {
                        window.location.href = "./cipru.html";
                    } else if (index === 1) {
                        window.location.href = "./greece.html";
                    }
                }, 300);
            }
        });
    } else {
        console.error("Galeria nu a fost găsită!");
    }
});