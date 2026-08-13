const surpriseButton =
    document.getElementById("surpriseButton");

const messageSection =
    document.getElementById("message");


const birthdayMusic =
    new Audio("assets/music/happy-birthday.mp3");

birthdayMusic.volume = 0.7;


surpriseButton.addEventListener("click", () => {

    // Start birthday music
    birthdayMusic.play();

    // Create confetti
    createConfetti();

    // Reveal message
    setTimeout(() => {

        messageSection.classList.add("show");

        messageSection.scrollIntoView({
            behavior: "smooth"
        });

    }, 700);

});


function createConfetti() {

    const emojis = [
        "🎉",
        "🎊",
        "💗",
        "💕",
        "💖",
        "✨",
        "🌸",
        "🎀"
    ];


    for (let i = 0; i < 60; i++) {

        const confetti =
            document.createElement("span");

        confetti.classList.add("confetti");

        confetti.textContent =
            emojis[
                Math.floor(
                    Math.random() * emojis.length
                )
            ];


        confetti.style.left =
            Math.random() * 100 + "vw";


        confetti.style.animationDuration =
            2 + Math.random() * 2 + "s";


        confetti.style.animationDelay =
            Math.random() * 0.5 + "s";


        document.body.appendChild(confetti);


        setTimeout(() => {

            confetti.remove();

        }, 4500);

    }

}

// ================================
// BIRTHDAY LETTER
// ================================

const letterButton =
    document.getElementById("letterButton");

const letterContent =
    document.getElementById("letterContent");


letterButton.addEventListener("click", () => {

    letterContent.classList.toggle("open");


    if (letterContent.classList.contains("open")) {

        letterButton.textContent =
            "Close My Letter 💕";

    } else {

        letterButton.textContent =
            "Open My Letter 💌";

    }

});

// ================================
// FINAL SURPRISE
// ================================

const messageSectionElement =
    document.getElementById("message");


const finalSurpriseTrigger =
    document.createElement("div");

finalSurpriseTrigger.className =
    "final-surprise-trigger";


finalSurpriseTrigger.innerHTML = `

    <p class="final-surprise-title">
        One More Surprise 🎁
    </p>

    <p class="final-surprise-subtitle">
        I saved one last little thing for you.
    </p>

    <button class="final-surprise-button">
        Open One More Surprise 💗
    </button>

`;


messageSectionElement
    .querySelector(".message-card")
    .appendChild(finalSurpriseTrigger);


// Final screen

const finalScreen =
    document.createElement("div");

finalScreen.className =
    "final-surprise-screen";


finalScreen.innerHTML = `

    <div class="final-surprise-content">

        <div class="big-heart">
            💗
        </div>

        <h2>
            HAPPY BIRTHDAY,<br>
            MBU! 🎂
        </h2>

        <p>
            May your days be filled with
            happiness, love, laughter,
            and beautiful moments.
        </p>

        <p>
            Never forget how special you are. 🌷
        </p>

        <p class="final-signature">
            Have the most wonderful birthday. 💕
        </p>

        <button class="final-close-button">
            Back to the Surprise
        </button>

    </div>

`;


document.body.appendChild(finalScreen);


// Open final surprise

const finalButton =
    finalSurpriseTrigger
        .querySelector(".final-surprise-button");


finalButton.addEventListener("click", () => {

    finalScreen.classList.add("show");

    createConfetti();

});


// Close final surprise

const finalCloseButton =
    finalScreen
        .querySelector(".final-close-button");


finalCloseButton.addEventListener("click", () => {

    finalScreen.classList.remove("show");

});

// ================================
// BIRTHDAY COUNTDOWN
// ================================

const countdownContainer =
    document.createElement("div");

countdownContainer.className =
    "countdown";


countdownContainer.innerHTML = `

    <div class="countdown-box">
        <span
            id="days"
            class="countdown-number"
        >
            00
        </span>

        <span class="countdown-label">
            DAYS
        </span>
    </div>


    <div class="countdown-box">
        <span
            id="hours"
            class="countdown-number"
        >
            00
        </span>

        <span class="countdown-label">
            HOURS
        </span>
    </div>


    <div class="countdown-box">
        <span
            id="minutes"
            class="countdown-number"
        >
            00
        </span>

        <span class="countdown-label">
            MINUTES
        </span>
    </div>


    <div class="countdown-box">
        <span
            id="seconds"
            class="countdown-number"
        >
            00
        </span>

        <span class="countdown-label">
            SECONDS
        </span>
    </div>

`;


const birthdayDate =
    document.querySelector(".birthday-date");


birthdayDate.insertAdjacentElement(
    "afterend",
    countdownContainer
);


const countdownMessage =
    document.createElement("p");

countdownMessage.className =
    "countdown-message";


countdownContainer.insertAdjacentElement(
    "afterend",
    countdownMessage
);


function updateCountdown() {

    const birthday =
        new Date("August 20, 2026 00:00:00");

    const now =
        new Date();

    const difference =
        birthday - now;


    if (difference <= 0) {

        countdownContainer.style.display =
            "none";

        countdownMessage.textContent =
            "🎉 TODAY IS YOUR SPECIAL DAY! 🎉";

        return;
    }


    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (difference /
            (1000 * 60 * 60)) % 24
        );


    const minutes =
        Math.floor(
            (difference /
            (1000 * 60)) % 60
        );


    const seconds =
        Math.floor(
            (difference /
            1000) % 60
        );


    document.getElementById("days")
        .textContent =
        String(days).padStart(2, "0");


    document.getElementById("hours")
        .textContent =
        String(hours).padStart(2, "0");


    document.getElementById("minutes")
        .textContent =
        String(minutes).padStart(2, "0");


    document.getElementById("seconds")
        .textContent =
        String(seconds).padStart(2, "0");

}


updateCountdown();

setInterval(
    updateCountdown,
    1000
);

// ================================
// WELCOME SCREEN
// ================================

const welcomeScreen =
    document.getElementById("welcomeScreen");

const welcomeButton =
    document.getElementById("welcomeButton");


welcomeButton.addEventListener("click", () => {

    welcomeScreen.classList.add("hide");

});
