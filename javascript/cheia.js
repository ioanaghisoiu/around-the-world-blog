document.addEventListener("DOMContentLoaded", () => {
    
    const paragraf = document.querySelector(".text1");
    const buton = document.getElementById("btn-culoare");

    
    if (paragraf && buton) {
        
        // modificarea elem din mouse + schimbare aleatorie a culorii
        buton.addEventListener("click", () => {
            
            
            const varianta = Math.floor(Math.random() * 2);

            
            if (varianta === 0) {
                paragraf.style.color = "black";
            } else {
                paragraf.style.color = "red";
            }


            console.log("Culoarea a fost schimbată în: " + paragraf.style.color.toUpperCase());
        });
    }

    // sgv
    const mountain = document.getElementById("mountain-svg");
    
    if (mountain) {
        mountain.addEventListener("click", () => {
            
            mountain.classList.toggle("svg-active");
            console.log("SVG munte activat/dezactivat");
        });
    }

    
    const canvas = document.getElementById("travel-canvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");

 
        ctx.fillStyle = "#DCEFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // canvas
        ctx.beginPath();
        ctx.moveTo(0, 90);      // pct start st jos
        ctx.lineTo(100, 40);    // vf 1
        ctx.lineTo(200, 80);    // vale
        ctx.lineTo(300, 30);    // vf 2 
        ctx.lineTo(400, 70);    // vale
        ctx.lineTo(500, 45);    // vf 3
        ctx.lineTo(600, 90);    // pct stop dr jos
        
        ctx.strokeStyle = "#0A3D62";
        ctx.lineWidth = 3;
        ctx.lineJoin = "round"; // rotunjeste colturile
        ctx.stroke();

        // soare 
        ctx.beginPath();
        ctx.arc(520, 35, 15, 0, Math.PI * 2); 
        ctx.fillStyle = "#FFD700";
        ctx.fill();
        
        console.log("Canvas-ul a fost randat cu succes!");
    }
});