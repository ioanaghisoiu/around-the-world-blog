window.onload = function(){
//Selectati elementele din formular


//Functia care adauga o postare
function adaugaPostare() {
    // preluati valorile titlu si continut din formular folosind "value"
    let titlu = document.getElementById("titlu").value;
    let continut = document.getElementById("post").value;
    let postari =document.getElementById("postari");
    

  
    //creati elementul article si adaugati clasa "post"
    const articol = document.createElement("article");
    articol.className = "post";
    

    //creati un h3 pentru titlu si un span cu data curenta
    const h3 = document.createElement("h3");
    h3.innerText = titlu;
    

  
    //adaugati span in h3
let s =document.createElement("span");

let d =new Date();
alert(d);
s.innerHTML= ` / ${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}`

    

    //creati un paragraf pentru continutul postarii
    let paragraf = document.createElement("p");
    paragraf.innerText = continut;
    
    //adaugati h3 si p in articol
    articol.appendChild(h3);
    articol.appendChild(paragraf);
   

    //adaugati articolul in containerul #postari
    postari.appendChild(articol);


    //la dublu click pe articol, stergeti-l
    articol.ondblclick = function() {
      // stergeti articolul
    }

}

// leagati functia de butonul "Adauga"
document.querySelector("button").onclick = adaugaPostare;
};