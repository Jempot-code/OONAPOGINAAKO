const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const loadingScreen = document.getElementById("loadingScreen");

let yesScale = 1;
let noClicks = 0;

const messages = [

    "Sure ka ba diyan? 🤨",

    "Mukhang maling button ang napindot mo. 😂",

    "Hindi ka pa rin sumusuko? 😆",

    "Lumalakas na yung YES ah. 😎",

    "Sige lang... lalaki pa 'yan. 😂",

    "Aminin mo na kasi. 😏",

    "Last chance mo na. 🤣",

    "Pagod na yung NO button. 😭",

    "Hindi ka na makakatakas. 😎",

    "Required ang YES. 😂"

];

noBtn.addEventListener("click", () => {

    noClicks++;

    message.textContent =
    messages[Math.min(noClicks - 1, messages.length - 1)];

    yesScale += 0.18;

    yesBtn.style.transform =
    'scale(${yesScale})';

    noBtn.classList.add("move");

    const area =
    document.querySelector(".button-area");

    const areaWidth =
    area.clientWidth;

    const areaHeight =
    area.clientHeight;

    const btnWidth =
    noBtn.offsetWidth;

    const btnHeight =
    noBtn.offsetHeight;

    const randomX =
    Math.random() * (areaWidth - btnWidth);

    const randomY =
    Math.random() * (areaHeight - btnHeight);

    noBtn.style.left =
    randomX + "px";

    noBtn.style.top =
    randomY + "px";

});

noBtn.addEventListener("mouseenter", () => {

    if(noClicks < 2) return;

    const area =
    document.querySelector(".button-area");

    const randomX =
    Math.random() *
    (area.clientWidth - noBtn.offsetWidth);

    const randomY =
    Math.random() *
    (area.clientHeight - noBtn.offsetHeight);

    noBtn.style.left =
    randomX + "px";

    noBtn.style.top =
    randomY + "px";

});

const progressBar = document.getElementById("progressBar");
const loadingStatus = document.getElementById("loadingStatus");

yesBtn.addEventListener("click", () => {

    yesBtn.disabled = true;
    noBtn.disabled = true;

    loadingScreen.classList.add("show");

    let progress = 0;

    const status = [

        "Initializing...",

        "Checking answer...",

        "Analyzing confidence...",

        "Consulting Pogi Database... 😂",

        "Almost done...",

        "Access Granted 😎"

    ];

    let index = 0;

    const interval = setInterval(() => {

        progress += 20;

        progressBar.style.width = progress + "%";

        loadingStatus.textContent = status[index];

        index++;

        if(progress >= 100){

            clearInterval(interval);

            setTimeout(()=>{

                window.location.href="letter.html";

            },700);

        }

    },350);

});