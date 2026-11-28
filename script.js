/* =====================================
   PERSONALIZATION
   UBAH NAMA DAN PESAN DI SINI
===================================== */

const CONFIG = {
    personName: "Israa",
    senderName: "Your Favorite Person",

    letter: `Happy Birthday, Israa! ❤️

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

Sekali lagi, selamat ulang tahun, Israa.
Jangan lupa bahagia.
Kalau bisa, bahagianya sama aku juga.

With love,
Your favorite human. ❤️`
};


/* =====================================
   ELEMENTS & INITIALIZATION
===================================== */

const $ = (id) => document.getElementById(id);

const terminalText = $("terminalText");
const progressBar = $("progressBar");
const startButton = $("startButton");
const giftButton = $("giftButton");
const heartsContainer = $("hearts");

const musicToggle = $("musicToggle");
const musicLabel = $("musicLabel");

/* YOUTUBE MUSIC VARIABLES */

let music = null;
let musicReady = false;
let musicPlaying = false;
let pendingPlay = false;

const MUSIC_VIDEO_ID = "FcOctsNXyjk";
const MUSIC_START_SECOND = 18;   // ganti mis. 45 kalau mau mulai dari reff
const MUSIC_VOLUME = 70;

$("personName").textContent = CONFIG.personName;
$("letterPersonName").textContent = CONFIG.personName;
$("senderName").textContent = CONFIG.senderName;

let terminalIndex = 0;
let letterTimer = null;
let letterIndex = 0;
let heartsEnabled = true;
let giftDodges = 0;

const terminalMessages = [
    "> Initializing Birthday.exe...",
    "> Connecting to happiness server...",
    "> Searching for someone special...",
    "> Special person detected: " + CONFIG.personName + " ♥",
    "> Loading beautiful memories...",
    "> Preparing a special surprise...",
    "> All systems ready!"
];


/* =====================================
   MUSIC HELPERS
===================================== */

function playMusic() {

    if (musicReady && music) {

        music.unMute();
        music.setVolume(MUSIC_VOLUME);
        music.playVideo();

    } else {

        // Player belum siap: putar otomatis begitu onReady jalan
        pendingPlay = true;

        if (musicLabel) {
            musicLabel.textContent = "Loading music...";
        }
    }
}


/* =====================================
   TERMINAL LOADING
===================================== */

function terminalLoading() {
    const interval = setInterval(() => {

        if (terminalIndex >= terminalMessages.length) {
            clearInterval(interval);
            return;
        }

        const line = document.createElement("div");

        line.textContent = terminalMessages[terminalIndex];

        terminalText.appendChild(line);

        terminalIndex++;

        progressBar.style.width =
            (terminalIndex / terminalMessages.length) * 100 + "%";

        if (terminalIndex === terminalMessages.length) {

            clearInterval(interval);

            $("readyText").textContent =
                "System ready. A little surprise awaits you ♥";

            startButton.disabled = false;
        }

    }, 720);
}


/* =====================================
   PAGE NAVIGATION
===================================== */

function showPage(id) {

    const target = $(id);

    if (!target) return;

    document.querySelectorAll(".page").forEach((page) => {
        page.classList.remove("active");
    });

    target.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function startSurprise() {

    // Dipanggil langsung dari klik tombol, jadi browser mengizinkan suara
    playMusic();

    showPage("welcome");

    createHearts(16);
}

function openEnvelopePage() {

    showPage("envelopePage");
}


/* =====================================
   ENVELOPE & LETTER
===================================== */

function openLetter() {

    const envelope = document.querySelector(".envelope");

    if (!envelope || envelope.classList.contains("open")) {
        return;
    }

    envelope.classList.add("open");

    setTimeout(() => {

        showPage("letterPage");

        typeLetter();

    }, 900);
}


function typeLetter() {

    const element = $("letterText");
    const cakeButton = $("cakeButton");
    const skipButton = $("skipLetterButton");

    clearInterval(letterTimer);

    element.textContent = "";

    letterIndex = 0;

    cakeButton.disabled = true;

    skipButton.hidden = false;

    const text = CONFIG.letter;

    const step = () => {

        element.textContent += text.charAt(letterIndex);

        letterIndex++;

        if (letterIndex >= text.length) {

            clearInterval(letterTimer);

            letterTimer = null;

            cakeButton.disabled = false;

            skipButton.hidden = true;
        }
    };

    letterTimer = setInterval(step, 22);
}


function skipLetter() {

    clearInterval(letterTimer);

    letterTimer = null;

    $("letterText").textContent = CONFIG.letter;

    $("cakeButton").disabled = false;

    $("skipLetterButton").hidden = true;
}


function showCake() {

    showPage("cakePage");
}


/* =====================================
   BIRTHDAY CAKE
===================================== */

function blowCandle() {

    const flame = $("flame");
    const finalButton = $("finalButton");

    if (!flame || flame.classList.contains("off")) {
        return;
    }

    flame.classList.add("off");

    $("wishText").textContent =
        "Your wish has been sent to the universe! ✨❤️";

    finalButton.disabled = false;

    createHearts(28);

    createConfetti(55);
}


function showFinal() {

    showPage("finalPage");

    createHearts(32);
}


/* =====================================
   FLOATING HEARTS
===================================== */

function createHearts(amount = 12) {

    if (!heartsEnabled || !heartsContainer) {
        return;
    }

    const emojis = [
        "❤️",
        "💗",
        "💕",
        "💖",
        "🌸",
        "🌷"
    ];

    const current = heartsContainer.childElementCount;

    const allowed = Math.min(
        amount,
        Math.max(0, 42 - current)
    );

    for (let i = 0; i < allowed; i++) {

        const heart = document.createElement("div");

        const duration = 4 + Math.random() * 3.5;

        heart.className = "heart";

        heart.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize =
            (13 + Math.random() * 17) + "px";

        heart.style.animationDuration = duration + "s";

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }
}


/* =====================================
   CONFETTI
===================================== */

function createConfetti(amount = 45) {

    const colors = [
        "#f39ab6",
        "#ffd2df",
        "#e9b7d1",
        "#fff0a8",
        "#ffffff"
    ];

    for (let i = 0; i < amount; i++) {

        const piece = document.createElement("span");

        const duration = 1800 + Math.random() * 1800;

        piece.style.position = "fixed";
        piece.style.zIndex = "15";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.top = "-15px";

        piece.style.width =
            (5 + Math.random() * 6) + "px";

        piece.style.height =
            (8 + Math.random() * 9) + "px";

        piece.style.borderRadius =
            Math.random() > .5 ? "50%" : "2px";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.pointerEvents = "none";

        piece.animate(
            [
                {
                    transform: "translate3d(0,0,0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: `translate3d(${(Math.random() - .5) * 180}px, ${window.innerHeight + 40}px, 0) rotate(${Math.random() * 900}deg)`,
                    opacity: .1
                }
            ],
            {
                duration: duration,
                easing: "cubic-bezier(.2,.7,.3,1)"
            }
        );

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, duration);
    }
}


/* =====================================
   FINAL CHOICE - DODGING GIFT BUTTON
===================================== */

function dodgeGift() {

    const area = $("choiceArea");

    if (
        !area ||
        !giftButton ||
        giftButton.style.display === "none"
    ) {
        return;
    }

    const maxX = Math.max(
        0,
        area.clientWidth - giftButton.offsetWidth
    );

    const maxY = Math.max(
        0,
        area.clientHeight - giftButton.offsetHeight
    );

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    giftButton.style.left = `${x}px`;
    giftButton.style.top = `${y}px`;

    giftDodges++;

    if (giftDodges === 3) {
        giftButton.textContent = "Hehe, coba lagi 🎁";
    }
}


if (giftButton) {

    giftButton.addEventListener("pointerenter", (event) => {

        if (event.pointerType === "mouse") {
            dodgeGift();
        }

    });

    giftButton.addEventListener("pointerdown", (event) => {

        event.preventDefault();

        dodgeGift();

    });

    giftButton.addEventListener("click", (event) => {

        event.preventDefault();

        dodgeGift();

    });
}


function chooseMe() {

    const reveal = $("loveReveal");

    reveal.classList.add("show");

    createHearts(30);

    $("youButton").textContent = "Pilihan terbaik ❤️";

    $("youButton").disabled = true;

    giftButton.style.display = "none";

    reveal.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


/* =====================================
   YOUTUBE MUSIC PLAYER
===================================== */

window.onYouTubeIframeAPIReady = function () {

    if (!document.getElementById("youtubePlayer")) {
        console.error("Elemen youtubePlayer tidak ditemukan.");
        return;
    }

    music = new YT.Player("youtubePlayer", {

        width: "300",
        height: "169",

        videoId: MUSIC_VIDEO_ID,

        playerVars: {
            autoplay: 0,
            controls: 0,
            loop: 1,
            playlist: MUSIC_VIDEO_ID,
            start: MUSIC_START_SECOND,
            playsinline: 1,
            rel: 0
        },

        events: {

            onReady: function () {

                musicReady = true;

                if (musicLabel) {
                    musicLabel.textContent = "Play music";
                }

                // Kalau tombol RUN PROGRAM sudah ditekan sebelum player siap
                if (pendingPlay) {
                    pendingPlay = false;
                    playMusic();
                }
            },

            onStateChange: function (event) {

                if (event.data === YT.PlayerState.PLAYING) {

                    musicPlaying = true;

                    if (musicToggle) {
                        musicToggle.classList.add("is-playing");
                        musicToggle.setAttribute("aria-pressed", "true");
                    }

                    if (musicLabel) {
                        musicLabel.textContent = "Pause music";
                    }
                }

                if (
                    event.data === YT.PlayerState.PAUSED ||
                    event.data === YT.PlayerState.ENDED
                ) {

                    musicPlaying = false;

                    if (musicToggle) {
                        musicToggle.classList.remove("is-playing");
                        musicToggle.setAttribute("aria-pressed", "false");
                    }

                    if (musicLabel) {
                        musicLabel.textContent = "Play music";
                    }
                }
            },

            onError: function (event) {

                console.error("YouTube Player Error:", event.data);

                if (musicLabel) {
                    musicLabel.textContent = "Music unavailable";
                }
            }
        }
    });
};


function toggleMusic() {

    if (!musicReady || !music) {

        if (musicLabel) {
            musicLabel.textContent = "Loading music...";
        }

        return;
    }

    if (musicPlaying) {

        music.pauseVideo();

    } else {

        playMusic();
    }
}


if (musicToggle) {
    musicToggle.addEventListener("click", toggleMusic);
}


/* =====================================
   REPLAY
===================================== */

function replay() {

    window.location.reload();
}


/* =====================================
   START
===================================== */

terminalLoading();

setInterval(() => {

    if (document.visibilityState === "visible") {
        createHearts(2);
    }

}, 3200);

/* =====================================
   MUSIK MULAI DI INTERAKSI PERTAMA
===================================== */

(function unlockMusicOnFirstInteraction() {

    const events = ["click", "touchend", "keydown"];

    const handler = () => {

        events.forEach((name) =>
            document.removeEventListener(name, handler, true)
        );

        if (!musicPlaying) {
            playMusic();
        }
    };

    events.forEach((name) =>
        document.addEventListener(name, handler, true)
    );

})();