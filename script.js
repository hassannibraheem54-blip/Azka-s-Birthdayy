/* =====================================================
   PAGE NAVIGATION
===================================================== */

function goTo(number) {

    const current =
        document.querySelector(".page.active");

    const next =
        document.getElementById("page" + number);

    if (!next || current === next) {
        return;
    }

    current.classList.remove("active");

    setTimeout(() => {

        next.classList.add("active");

    }, 120);

}


/* =====================================================
   GIFT
===================================================== */

function openGift() {

    const gift =
        document.getElementById("gift");

    gift.style.animation =
        "giftOpen .8s ease forwards";

    startMusic();

    createBurst();

    setTimeout(() => {

        goTo(2);

    }, 650);
}


/* =====================================================
   MUSIC
===================================================== */

const music =
    document.getElementById("music");

const musicIcon =
    document.getElementById("musicIcon");

const musicText =
    document.getElementById("musicText");


function startMusic() {

    music.play()
        .then(() => {

            musicIcon.textContent = "❚❚";
            musicText.textContent = "Pause";

        })
        .catch(() => {

            console.log(
                "Browser blocked automatic playback."
            );

        });
}


function toggleMusic() {

    if (music.paused) {

        music.play();

        musicIcon.textContent = "❚❚";
        musicText.textContent = "Pause";

    } else {

        music.pause();

        musicIcon.textContent = "♫";
        musicText.textContent = "Music";

    }

}


/* =====================================================
   TYPEWRITER
===================================================== */

const typingElement =
    document.getElementById("typingText");

const typingMessage =
    "I made this little world just for you... ❤️";

let typingIndex = 0;


function typeText() {

    if (
        typingIndex <
        typingMessage.length
    ) {

        typingElement.textContent +=
            typingMessage.charAt(typingIndex);

        typingIndex++;

        setTimeout(typeText, 65);

    }

}

setTimeout(typeText, 700);


/* =====================================================
   FLOATING HEARTS
   IMPORTANT:
   Hearts only appear in SIDE ZONES.
   They never cover the content.
===================================================== */

const heartSymbols = [
    "♡",
    "♥",
    "♡",
    "❤",
    "✦"
];


function createFloatingHeart(zone) {

    const heart =
        document.createElement("div");

    heart.className =
        "floating-heart";

    heart.textContent =
        heartSymbols[
            Math.floor(
                Math.random() *
                heartSymbols.length
            )
        ];

    const size =
        10 + Math.random() * 14;

    const duration =
        8 + Math.random() * 7;

    const startX =
        Math.random() * 80;

    const drift =
        (Math.random() * 80) - 40;

    heart.style.left =
        startX + "%";

    heart.style.fontSize =
        size + "px";

    heart.style.color =
        Math.random() > .5
            ? "#ff8ebc"
            : "#e7aec5";

    heart.style.setProperty(
        "--drift",
        drift + "px"
    );

    heart.style.animationDuration =
        duration + "s";

    zone.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, (duration + 1) * 1000);
}


const leftZone =
    document.querySelector(".left-zone");

const rightZone =
    document.querySelector(".right-zone");


/*
    Only 2 hearts at a time.
    This keeps the screen clean.
*/

setInterval(() => {

    createFloatingHeart(leftZone);

}, 1800);


setInterval(() => {

    createFloatingHeart(rightZone);

}, 2300);


/* Initial hearts */

for (let i = 0; i < 4; i++) {

    setTimeout(() => {

        createFloatingHeart(
            i % 2 === 0
                ? leftZone
                : rightZone
        );

    }, i * 800);

}


/* =====================================================
   HEART BURST
===================================================== */

function createBurst() {

    const centerSymbols = [
        "♥",
        "♡",
        "✦"
    ];

    for (let i = 0; i < 18; i++) {

        const heart =
            document.createElement("div");

        heart.style.position =
            "fixed";

        heart.style.left =
            "50%";

        heart.style.top =
            "50%";

        heart.style.zIndex =
            "100";

        heart.style.pointerEvents =
            "none";

        heart.style.fontSize =
            (12 + Math.random() * 16) +
            "px";

        heart.style.color =
            "#ff8ebc";

        heart.textContent =
            centerSymbols[
                Math.floor(
                    Math.random() *
                    centerSymbols.length
                )
            ];

        const angle =
            Math.random() *
            Math.PI * 2;

        const distance =
            80 + Math.random() * 180;

        const x =
            Math.cos(angle) * distance;

        const y =
            Math.sin(angle) * distance;

        heart.animate(
            [
                {
                    transform:
                        "translate(-50%, -50%) scale(.3)",
                    opacity: 0
                },
                {
                    transform:
                        "translate(-50%, -50%) scale(1)",
                    opacity: 1
                },
                {
                    transform:
                        `translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        )
                        scale(.5)`,
                    opacity: 0
                }
            ],
            {
                duration:
                    1200 +
                    Math.random() * 600,

                easing:
                    "cubic-bezier(.2,.8,.3,1)"
            }
        );

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 2000);
    }
}


/* =====================================================
   FINAL CELEBRATION
===================================================== */

function celebrate() {

    goTo(6);

    setTimeout(() => {

        createConfetti();

        createFinalHearts();

    }, 700);

}


/* =====================================================
   CONFETTI
===================================================== */

function createConfetti() {

    const pieces = 100;

    for (let i = 0; i < pieces; i++) {

        const piece =
            document.createElement("div");

        piece.className =
            "confetti-piece";

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.background =
            randomConfettiColor();

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        piece.style.width =
            5 + Math.random() * 5 + "px";

        piece.style.height =
            8 + Math.random() * 10 + "px";

        document
            .getElementById("confetti")
            .appendChild(piece);

        setTimeout(() => {

            piece.remove();

        }, 6000);
    }
}


function randomConfettiColor() {

    const colors = [
        "#ff5b9d",
        "#ff9fc5",
        "#ffd1e2",
        "#ffffff",
        "#d94d88"
    ];

    return colors[
        Math.floor(
            Math.random() * colors.length
        )
    ];
}


/* =====================================================
   FINAL HEART EFFECT
===================================================== */

function createFinalHearts() {

    for (let i = 0; i < 12; i++) {

        setTimeout(() => {

            createFloatingHeart(
                i % 2 === 0
                    ? leftZone
                    : rightZone
            );

        }, i * 300);

    }
}


/* =====================================================
   RESTART
===================================================== */

function restart() {

    goTo(1);

    window.scrollTo(0, 0);

}


/* =====================================================
   PREVENT PAGE SCROLL BEHAVIOUR
===================================================== */

document
    .querySelectorAll(".page")
    .forEach(page => {

        page.addEventListener(
            "wheel",
            event => {

                /*
                  Content boxes can scroll,
                  whole screen cannot.
                */

            },
            { passive: true }
        );

    });