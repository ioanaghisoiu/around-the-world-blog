document.addEventListener("DOMContentLoaded", () => {
    const zone = document.getElementById("home-interactive-zone");
    const output = document.getElementById("dest-text");

    if (zone) {
        zone.addEventListener("click", function(e) {
           
        
            console.log("Ai apăsat pe (target):", e.target.tagName);
            console.log("Zona care a prins click-ul (currentTarget):", e.currentTarget.id);

            // cererea ajax di fisierul json
            
            fetch('javascript/destinations.json')
                .then(response => {
                    if (!response.ok) throw new Error("Fișierul JSON nu a fost găsit!");
                    return response.json();
                })
                .then(data => {

                    // alegem ceva la intamplare
                    const item = data[Math.floor(Math.random() * data.length)];
                    
                    // afisam in pagina
                    output.innerHTML = ` Destination: ${item.name} <br>  Why? ${item.reason}`;
                })
                .catch(err => {
                    console.error("Problema AJAX:", err);
                    output.innerHTML = "Nu am putut încărca destinația. Verifică fișierul JSON!";
                });
        });
    }
});