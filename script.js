
let stage = 1;
let photos = 0;
let stars = 0;
let holding = 0;
let timer;
let busy = false;

// Shorter way to select HTML elements

function get(id) {
    return document.getElementById(id);
}

const room = get("room");
const darkness = get("darkness");
const popup = get("popup");
const heart = get("heart");
const fill = get("fill");

// Flashlight

function moveLight(event) {
    let position = room.getBoundingClientRect();

    darkness.style.setProperty("--x", event.clientX - position.left + "px");
    darkness.style.setProperty("--y", event.clientY - position.top + "px");
}

room.addEventListener("pointermove", moveLight);
room.addEventListener("pointerdown", moveLight);

// Card content

const cards = ["memories", "fireplace", "love"];

const cardTitles = [
    "A Gift of Memories",
    "A Gift of Warmth",
    "A Gift of Love"
];

const cardTexts = [
    "Collect the three memories.",
    "Light the fireplace.",
    "Hold the heart for three seconds."
];

// Open gift

function openGift(number) {

    if (number !== stage || busy) return;

    busy = true;

    if (number < 4) {
        cards.forEach(id => get(id).hidden = true);

        popup.hidden = false;
        get(cards[number - 1]).hidden = false;

        get("cardTitle").textContent = cardTitles[number - 1];
        get("cardText").textContent = cardTexts[number - 1];
    } else {
        get("title").textContent = "Collect the Stars";
        get("hint").textContent = "Collect three golden stars.";

        document.querySelectorAll(".star").forEach(star => star.hidden = false);
    }
}

// Move to the next stage

function finishGift() {

    popup.hidden = true;
    get("gift" + stage).disabled = true;
    get("progress").textContent = stage + " / 4 gifts opened";

    stage++;
    busy = false;

    get("background").src = "images/room" + stage + ".jpg";
    darkness.style.opacity = (5 - stage) * 0.15;

    const titles = [
        "Unwrap December",
        "A Little Warmth",
        "A Little Love",
        "A Little Hope",
        "Make a Wish"
    ];

    get("title").textContent = titles[stage - 1];

    if (stage < 5) {
        get("gift" + stage).disabled = false;
        get("hint").textContent = "Open the next gift.";
    } else {
        get("wish").hidden = false;
        get("hint").textContent = "You brought Christmas to life.";
    }
}

// Complete a card

function completeCard(message) {
    get("cardText").textContent = message;
    setTimeout(finishGift, 1500);
}

// Gift 1 - Collect photographs

function collectPhoto(photo) {
    photo.classList.add("collected");
    photo.disabled = true;
    photos++;

    get("cardText").textContent = photos + " / 3 memories collected";

    if (photos === 3) {
        completeCard("Memories are gifts that last forever.");
    }
}

// Gift 2 - Light fireplace

function lightFire() {
    get("fire").textContent = "🔥";
    get("fire").classList.add("lit");
    get("fire").disabled = true;

    completeCard("A little warmth makes all the difference.");
}

// Gift 3 - Hold the heart

function startHolding() {

    if (timer || holding >= 100) return;

    heart.classList.add("holding");

    timer = setInterval(function() {
        holding++;
        fill.style.width = holding + "%";

        if (holding >= 100) {
            stopHolding();
            heart.disabled = true;
            completeCard("Love grows when you give it time.");
        }
    }, 30);
}

function stopHolding() {
    clearInterval(timer);
    timer = null;
    heart.classList.remove("holding");

    if (holding < 100) {
        holding = 0;
        fill.style.width = "0%";
    }
}

heart.addEventListener("pointerdown", startHolding);

["pointerup", "pointerleave", "pointercancel"].forEach(event => {
    heart.addEventListener(event, stopHolding);
});

heart.addEventListener("keydown", event => {
    if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        startHolding();
    }
});

heart.addEventListener("keyup", stopHolding);
heart.addEventListener("blur", stopHolding);

// Gift 4 - Collect stars

function collectStar(star) {
    star.hidden = true;
    stars++;

    get("hint").textContent = stars + " / 3 stars collected";

    if (stars === 3) finishGift();
}

// Christmas wish

function makeWish() {
    let wish = get("wishInput").value;

    if (wish.trim() === "") return;

    get("wish").hidden = true;
    get("title").textContent = "Merry Christmas!";
    get("hint").textContent = "May your wish come true: " + wish;
    get("restart").hidden = false;
}
