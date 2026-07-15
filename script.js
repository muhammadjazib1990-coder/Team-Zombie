const wachtwoord = "Muhammad1990";

const plaats = document.getElementById("plaats");
const loginKnop = document.getElementById("loginKnop");
const beheer = document.getElementById("beheer");
const nieuwePlek = document.getElementById("nieuwePlek");
const opslaanKnop = document.getElementById("opslaanKnop");

plaats.textContent =
localStorage.getItem("teamZombiePlek") ||
"Nog geen plek ingesteld.";

loginKnop.onclick = function(){

    let invoer = prompt("Voer het beheerderswachtwoord in:");

    if(invoer===wachtwoord){

        beheer.style.display="block";

        nieuwePlek.value=
        localStorage.getItem("teamZombiePlek") || "";

    }else if(invoer!==null){

        alert("Verkeerd wachtwoord!");

    }

}

opslaanKnop.onclick=function(){

    if(nieuwePlek.value.trim()===""){

        alert("Typ eerst een plek.");

        return;

    }

    localStorage.setItem(
        "teamZombiePlek",
        nieuwePlek.value
    );

    plaats.textContent=nieuwePlek.value;

    alert("Opgeslagen!");

}