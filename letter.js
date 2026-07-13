const intro = document.querySelector(".intro");
const letterCard = document.getElementById("letterCard");

setTimeout(()=>{

    intro.style.display="none";

    letterCard.style.display="block";

    letterCard.classList.add("fadeIn");

},1800);


const envelope = document.getElementById("envelope");
const letterText = document.getElementById("letterText");
const backBtn = document.getElementById("backBtn");



const finalMessage = `SABI SAYO POGI AKO EH... MAY 500 KA BA DIYAN? BAYARAN KO SA KATAPUSAN.😂😂😂`;

let i = 0;
let typing = false;


envelope.addEventListener("click", () => {

    if (typing) return;

    typing = true;

    envelope.classList.add("open");

    setTimeout(() => {

        typeWriter();

    }, 700);

});

function typeWriter(){

    if(i < finalMessage.length){

        letterText.textContent += finalMessage.charAt(i);

        i++;

        setTimeout(typeWriter, 40);

    }else{

        // Reveal ang final message
        setTimeout(showFinalReveal, 1000);

    }

}

backBtn.addEventListener("click", () => {

    window.location.href = "index.html";

});

const finalReveal = document.getElementById("finalReveal");

// Itago muna ang back button
backBtn.style.display = "none";

function showFinalReveal(){

    createConfetti();

    finalReveal.classList.add("show");

    setTimeout(()=>{

        backBtn.style.display = "inline-block";

        backBtn.classList.add("fadeIn");

    },2500);

}

function createConfetti(){

    for(let i = 0; i < 120; i++){

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

        confetti.style.opacity = Math.random();

        confetti.style.transform =
        'rotate(${Math.random()*360}deg)';

        document.body.appendChild(confetti);

        setTimeout(()=>{

            confetti.remove();

        },5000);

    }

}