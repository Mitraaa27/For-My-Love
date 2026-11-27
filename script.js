
/* =====================================
   PERSONALIZATION
   UBAH NAMA DAN PESAN DI SINI
===================================== */
// alert("JAVASCRIPT BERHASIL TERHUBUNG!");
const CONFIG = {
    personName: "Sayang",
    senderName: "Your Favorite Person",

    letter: `Happy Birthday, Sayang! ❤️

Akhirnya hari ini datang juga.
Hari ketika manusia yang satu ini resmi bertambah umur.

Selamat bertambah usia, ya.
Semoga makin bahagia, makin sehat,
makin banyak hal baik yang datang,
dan semoga semua yang sedang kamu usahakan
pelan-pelan menemukan jalannya.

Terima kasih sudah hadir di hidupku.
Terima kasih untuk cerita, tawa,
dan hal-hal sederhana yang mungkin
tidak kamu sadari ternyata berarti banyak buatku.

Aku memang belum bisa menjanjikan
semuanya akan selalu sempurna.
Tapi aku mau tetap ada,
menemani hari-harimu,
mendengarkan cerita random-mu,
bahkan cerita yang sebenarnya sudah pernah
kamu ceritakan sebanyak tiga kali. WKWK.

Pokoknya, jangan terlalu keras sama diri sendiri.
Kamu sudah melakukan yang terbaik
dan aku harap kamu selalu punya alasan
untuk tersenyum.

Sekali lagi, selamat ulang tahun, Sayang.
Jangan lupa bahagia.
Kalau bisa, bahagianya sama aku juga.

With love,
Your favorite human. ❤️`
};

/* =====================================
   INITIALIZATION
===================================== */

document.getElementById("personName").textContent =
    CONFIG.personName;

document.getElementById("senderName").textContent =
    CONFIG.senderName;

const terminalText = document.getElementById("terminalText");
const progressBar = document.getElementById("progressBar");
const startButton = document.getElementById("startButton");

let currentMessage = 0;

const terminalMessages = [
    "> Initializing Birthday.exe...",
    "> Connecting to happiness server...",
    "> Searching for someone special...",
    "> Special person detected ❤️",
    "> Loading beautiful memories...",
    "> Preparing a special surprise...",
    "> All systems ready!"
];

/* =====================================
   TERMINAL LOADING
===================================== */

function terminalLoading() {
    const interval = setInterval(() => {

        terminalText.innerHTML +=
            terminalMessages[currentMessage] + "<br>";

        currentMessage++;

        const percentage =
            (currentMessage / terminalMessages.length) * 100;

        progressBar.style.width = percentage + "%";

        if (currentMessage >= terminalMessages.length) {
            clearInterval(interval);

            document.getElementById("readyText").textContent =
                "System ready. A little surprise awaits you ❤️";

            startButton.disabled = false;
        }

    }, 850);
}

terminalLoading();

/* =====================================
   PAGE NAVIGATION
===================================== */

function showPage(id) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* =====================================
   START SURPRISE
===================================== */

function startSurprise() {
    showPage("welcome");
    createHearts(20);
}

function openEnvelopePage() {
    showPage("envelopePage");
}

/* =====================================
   OPEN ENVELOPE
===================================== */

function openLetter() {

    const envelope = document.querySelector(".envelope");

    if (envelope.classList.contains("open")) {
        return;
    }

    envelope.classList.add("open");

    setTimeout(() => {
        showPage("letterPage");
        typeLetter();
    }, 1100);
}

/* =====================================
   TYPEWRITER LETTER
===================================== */

function typeLetter() {

    const element = document.getElementById("letterText");
    const cakeButton = document.getElementById("cakeButton");

    element.textContent = "";
    cakeButton.disabled = true;

    const text = CONFIG.letter;
    let index = 0;

    const interval = setInterval(() => {

        element.textContent += text.charAt(index);
        index++;

        if (index >= text.length) {
            clearInterval(interval);
            cakeButton.disabled = false;
        }

    }, 30);
}

/* =====================================
   BIRTHDAY CAKE
===================================== */

function showCake() {
    showPage("cakePage");
}

function blowCandle() {

    const flame = document.getElementById("flame");
    const wishText = document.getElementById("wishText");
    const finalButton = document.getElementById("finalButton");

    if (flame.classList.contains("off")) {
        return;
    }

    flame.classList.add("off");

    wishText.textContent =
        "Your wish has been sent to the universe! ✨❤️";

    finalButton.disabled = false;

    createHearts(35);
}

/* =====================================
   FINAL SURPRISE
===================================== */

function showFinal() {
    showPage("finalPage");
    createHearts(45);
}

/* =====================================
   FLOATING HEART ANIMATION
===================================== */

function createHearts(amount = 15) {

    const container = document.getElementById("hearts");

    const emojis = ["❤️", "💗", "💕", "💖", "🌸", "🌷"];

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize =
            (14 + Math.random() * 18) + "px";

        const duration = 4 + Math.random() * 4;

        heart.style.animationDuration = duration + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }
}

/* =====================================
   BACKGROUND ANIMATION
===================================== */

setInterval(() => {
    if (document.visibilityState === "visible") {
        createHearts(3);
    }
}, 2500);


/* =====================================
   PILIHAN TERAKHIR - TOMBOL KABUR
===================================== */

const giftButton = document.getElementById("giftButton");

function dodgeGift() {
    const area = document.getElementById("choiceArea");

    const maxX = area.clientWidth - giftButton.offsetWidth;
    const maxY = area.clientHeight - giftButton.offsetHeight;

    const randomX = Math.max(0, Math.random() * maxX);
    const randomY = Math.max(0, Math.random() * maxY);

    giftButton.style.left = randomX + "px";
    giftButton.style.top = randomY + "px";
}

giftButton.addEventListener("pointerenter", dodgeGift);

giftButton.addEventListener("pointerdown", function(event) {
    event.preventDefault();
    dodgeGift();
});

giftButton.addEventListener("click", dodgeGift);


/* =====================================
   PILIH MAU AKU
===================================== */

function chooseMe() {
    const reveal = document.getElementById("loveReveal");

    reveal.classList.add("show");

    createHearts(35);

    document.getElementById("youButton").textContent =
        "Pilihan terbaik ❤️";

    document.getElementById("youButton").disabled = true;

    document.getElementById("giftButton").style.display = "none";

    reveal.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

/* =====================================
   REPLAY
===================================== */

function replay() {
    location.reload();
}
