
// =====================================
// 12 BOOM-RELATED QUESTIONS
// =====================================

const questions = [
  {
    question: "Boom suddenly uploads a new picture. What's your reaction?",
    answers: [
      "Save it before even liking it.",
      "Zoom in like I'm investigating a crime.",
      "Scream, repost and disappear.",
      "Stare at it for the next 45 minutes."
    ],
    types: [0, 1, 5, 2]
  },
  {
    question: "What happens when Boom goes live?",
    answers: [
      "Cancel everything. This is an emergency.",
      "Watch silently and smile at my screen.",
      "Comment like he can actually hear me.",
      "Record everything for historical purposes."
    ],
    types: [1, 2, 5, 4]
  },
  {
    question: "Which Boom detail catches your attention first?",
    answers: [
      "His smile. It's actually unfair.",
      "His personality and chaotic energy.",
      "The obsession with his abs. I'm not even sorry.",
      "Literally everything. No further questions."
    ],
    types: [0, 1, 3, 6]
  },
  {
    question: "Boom announces a new project. What do you do?",
    answers: [
      "Start planning my entire schedule around it.",
      "Tell everyone I know.",
      "Wait for updates like a professional investigator.",
      "Already preparing my emotional support."
    ],
    types: [5, 4, 1, 0]
  },
  {
    question: "Someone says they don't understand the Boom hype.",
    answers: [
      "Prepare a presentation with evidence.",
      "Respectfully disagree. Very respectfully.",
      "Send them 50 pictures.",
      "Their loss, honestly."
    ],
    types: [4, 0, 5, 3]
  },
  {
    question: "Choose your ideal day with Boom content.",
    answers: [
      "Rewatching all his old interviews.",
      "Watching edits until 4 AM.",
      "Looking through every photo ever posted.",
      "Laughing at his funniest moments."
    ],
    types: [2, 6, 4, 1]
  },
  {
    question: "How do you react when Boom smiles?",
    answers: [
      "My day is officially fixed.",
      "I forget how to function.",
      "Screenshot. Wallpaper. Everything.",
      "I become the loudest person alive."
    ],
    types: [0, 3, 4, 5]
  },
  {
    question: "What would your job be in the Boom fandom?",
    answers: [
      "Head of Boom's unofficial PR department.",
      "Chief investigator of every update.",
      "Professional editor and repost machine.",
      "Full-time emotional support Jelly."
    ],
    types: [4, 1, 5, 0]
  },
  {
    question: "Boom hasn't posted for a while. What now?",
    answers: [
      "Checking his account every five minutes.",
      "Rewatching old content to survive.",
      "Making dramatic announcements.",
      "Pretending I'm okay. I'm not."
    ],
    types: [1, 2, 5, 3]
  },
  {
    question: "Pick a word that describes your fandom life.",
    answers: [
      "Chaotic.",
      "Dedicated.",
      "Delusional.",
      "Unconditional."
    ],
    types: [1, 4, 6, 0]
  },
  {
    question: "If you could tell Boom one thing, what would it be?",
    answers: [
      "Please keep smiling.",
      "You have no idea how loved you are.",
      "Please post more often.",
      "Thank you for making us happy."
    ],
    types: [0, 2, 5, 3]
  },
  {
    question: "Finally, how much of your brain space does Boom occupy?",
    answers: [
      "A reasonable amount. Definitely.",
      "About 99.9 percent.",
      "I have officially lost control.",
      "There is no brain space left."
    ],
    types: [2, 6, 1, 3]
  }
];


// =====================================
// SEVEN JELLY PERSONALITIES
// =====================================

const jellyResults = [
  {
    name: "The Sweetheart",
    title: "Professional Boom Admirer",
    description: "You're the soft-hearted Jelly. One smile from Boom and your entire day becomes better. You spread love, support and positive energy everywhere."
  },
  {
    name: "The Chaos Magnet",
    title: "CEO of Boom-Related Chaos",
    description: "Peace was never an option. You're loud, funny, dramatic and always ready to turn a simple Boom update into a whole event."
  },
  {
    name: "The Dreamer",
    title: "Full-Time Resident of Boom's World",
    description: "Your imagination has no limits. You replay moments, save memories and somehow find a way to think about Boom in every situation."
  },
  {
    name: "The Loyal Jelly",
    title: "Boom's Forever Supporter",
    description: "Your loyalty is unmatched. Through every update, project and quiet day, you're always here supporting Boom with your whole heart."
  },
  {
    name: "The Savage One",
    title: "Tharatorn's Unpaid PR Manager",
    description: "You have opinions, receipts and absolutely no hesitation. You defend your favourite and bring the energy whenever needed."
  },
  {
    name: "The Social Butterfly",
    title: "Full-Time Fandom Representative",
    description: "You love sharing, posting, laughing and connecting with other Jellies. The fandom would be a lot quieter without you."
  },
  {
    name: "The Fearless Jelly",
    title: "Victim of Tharatorn's Face Card",
    description: "You have accepted your fate. One picture, one smile and one update are enough to send you into another dimension."
  }
];


// =====================================
// HTML ELEMENTS
// =====================================

const introArea = document.getElementById("introArea");
const quizArea = document.getElementById("quizArea");
const resultArea = document.getElementById("resultArea");

const cardBuilder = document.getElementById("cardBuilder");
const cardArea = document.getElementById("cardArea");

const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");

const identityButton = document.getElementById("identityButton");
const generateCardButton = document.getElementById("generateCardButton");
const downloadCardButton = document.getElementById("downloadCardButton");

const restartButton = document.getElementById("restartButton");
const backToResultButton = document.getElementById("backToResultButton");
const editCardButton = document.getElementById("editCardButton");
const restartFromCardButton = document.getElementById("restartFromCardButton");

const questionNumber = document.getElementById("questionCounter");
const progressLabel = document.getElementById("progressLabel");
const progressBar = document.getElementById("progressBar");

const questionText = document.getElementById("questionText");
const answerButtons = document.getElementById("answerButtons");

const resultName = document.getElementById("resultName");
const resultDescription = document.getElementById("resultDescription");

const jellyName = document.getElementById("jellyName");
const jellyTitle = document.getElementById("jellyTitle");
const jellyIdentity = document.getElementById("jellyIdentity");

const boomPhoto = document.getElementById("boomPhoto");

const canvas = document.getElementById("identityCanvas");
const ctx = canvas.getContext("2d");


// =====================================
// QUIZ VARIABLES
// =====================================

let currentQuestion = 0;
let selectedType = null;

let scores = Array(7).fill(0);

let finalResultIndex = 0;
let uploadedImage = null;

let memberNumber = Math.floor(1000 + Math.random() * 9000);


// =====================================
// DEFAULT BOOM PHOTO
// =====================================

const defaultBoomImage = new Image();

defaultBoomImage.src = "boom-hero.jpg";


// =====================================
// BUTTON EVENTS
// =====================================

startButton.addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

identityButton.addEventListener("click", openCardBuilder);

generateCardButton.addEventListener("click", generateCard);

downloadCardButton.addEventListener("click", downloadCard);

restartButton.addEventListener("click", restartQuiz);

backToResultButton.addEventListener("click", function() {
    cardBuilder.hidden = true;
    resultArea.hidden = false;
});

editCardButton.addEventListener("click", function() {
    cardArea.hidden = true;
    cardBuilder.hidden = false;
});

restartFromCardButton.addEventListener("click", restartQuiz);


// =====================================
// START QUIZ
// =====================================

function startQuiz() {

    currentQuestion = 0;

    scores = Array(7).fill(0);

    selectedType = null;

    introArea.hidden = true;
    resultArea.hidden = true;
    cardBuilder.hidden = true;
    cardArea.hidden = true;

    quizArea.hidden = false;

    showQuestion();

}


// =====================================
// SHOW QUESTIONS
// =====================================

function showQuestion() {

    const question = questions[currentQuestion];

    selectedType = null;

    nextButton.disabled = true;

    questionNumber.textContent =
        "QUESTION " + (currentQuestion + 1) +
        " / " + questions.length;

    const progress =
        (currentQuestion / questions.length) * 100;

    progressBar.style.width = progress + "%";

    progressLabel.textContent =
        Math.round(progress) + "% completed";

    questionText.textContent = question.question;

    answerButtons.innerHTML = "";

    question.answers.forEach(function(answer, index) {

        const button = document.createElement("button");

        button.className = "answer-button";

        button.textContent = answer;

        button.addEventListener("click", function() {

            document.querySelectorAll(".answer-button").forEach(function(btn) {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");

            selectedType = question.types[index];

            nextButton.disabled = false;

        });

        answerButtons.appendChild(button);

    });

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "See My Result 💜"
            : "Next Question";

}


// =====================================
// NEXT QUESTION
// =====================================

function nextQuestion() {

    if (selectedType === null) {
        return;
    }

    scores[selectedType]++;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

}


// =====================================
// SHOW RESULT
// =====================================

function showResult() {

    quizArea.hidden = true;

    resultArea.hidden = false;

    const highestScore = Math.max(...scores);

    const winners = [];

    scores.forEach(function(score, index) {

        if (score === highestScore) {
            winners.push(index);
        }

    });

    finalResultIndex = winners[
        Math.floor(Math.random() * winners.length)
    ];

    const result = jellyResults[finalResultIndex];

    resultName.textContent = result.name;

    resultDescription.textContent = result.description;

    progressBar.style.width = "100%";

    progressLabel.textContent = "100% completed";

}


// =====================================
// OPEN CARD BUILDER
// =====================================

function openCardBuilder() {

    resultArea.hidden = true;

    cardBuilder.hidden = false;

    cardArea.hidden = true;

    // Automatically assign Jelliee Title

    jellyTitle.value =
        jellyResults[finalResultIndex].title;

}


// =====================================
// GENERATE CARD
// =====================================

function generateCard() {

    const name = jellyName.value.trim();

    if (name === "") {

        alert("Please enter your Jelliee Name first! 💜");

        jellyName.focus();

        return;

    }

    jellyTitle.value =
        jellyResults[finalResultIndex].title;

    const file = boomPhoto.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function(event) {

            const image = new Image();

            image.onload = function() {

                uploadedImage = image;

                showGeneratedCard();

            };

            image.onerror = function() {

                alert("This picture could not be opened. Please try another image.");

            };

            image.src = event.target.result;

        };

        reader.onerror = function() {
            alert("Could not read this image. Please try again.");
        };

        reader.readAsDataURL(file);

    } else {

        uploadedImage = null;

        if (
            defaultBoomImage.complete &&
            defaultBoomImage.naturalWidth > 0
        ) {

            showGeneratedCard();

        } else {

            defaultBoomImage.onload = showGeneratedCard;

            defaultBoomImage.onerror = function() {

                showGeneratedCard();

            };

        }

    }

}


function showGeneratedCard() {

    drawIdentityCard();

    cardBuilder.hidden = true;

    cardArea.hidden = false;

    cardArea.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// =====================================
// DRAW ROUNDED RECTANGLE
// =====================================

function roundedRect(x, y, width, height, radius, fill, stroke) {

    ctx.beginPath();

    ctx.roundRect(x, y, width, height, radius);

    if (fill) {

        ctx.fillStyle = fill;

        ctx.fill();

    }

    if (stroke) {

        ctx.strokeStyle = stroke;

        ctx.stroke();

    }

}


// =====================================
// DRAW IMAGE WITH COVER FIT
// =====================================

function drawImageCover(image, x, y, width, height) {

    const imageRatio = image.width / image.height;

    const boxRatio = width / height;

    let sx = 0;
    let sy = 0;
    let sw = image.width;
    let sh = image.height;

    if (imageRatio > boxRatio) {

        sw = image.height * boxRatio;

        sx = (image.width - sw) / 2;

    } else {

        sh = image.width / boxRatio;

        sy = (image.height - sh) / 2;

    }

    ctx.save();

    ctx.beginPath();

    ctx.roundRect(x, y, width, height, 15);

    ctx.clip();

    ctx.drawImage(
        image,
        sx,
        sy,
        sw,
        sh,
        x,
        y,
        width,
        height
    );

    ctx.restore();

}


// =====================================
// FIT LONG TEXT INSIDE CARD
// =====================================

function fitText(text, x, y, maxWidth, fontSize, fontFamily) {

    let size = fontSize;

    ctx.font = "bold " + size + "px " + fontFamily;

    while (
        ctx.measureText(text).width > maxWidth &&
        size > 13
    ) {

        size--;

        ctx.font = "bold " + size + "px " + fontFamily;

    }

    ctx.fillText(text, x, y);

}


// =====================================
// REALISTIC DECORATIVE FINGERPRINT
// =====================================

function drawFingerprint(centerX, centerY, size) {

    ctx.save();

    ctx.translate(centerX, centerY);

    ctx.strokeStyle = "#77549a";

    ctx.lineWidth = 2.5;

    ctx.lineCap = "round";

    ctx.lineJoin = "round";


    // Main fingerprint ridges

    for (let i = 0; i < 13; i++) {

        const scale = 1 - i * 0.065;

        if (scale < 0.22) {
            continue;
        }

        const rx = size * 0.62 * scale;

        const ry = size * 0.82 * scale;

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            rx,
            ry,
            0,
            Math.PI * 0.12,
            Math.PI * 1.88
        );

        ctx.stroke();

    }


    // Central fingerprint whorl

    for (let i = 0; i < 6; i++) {

        const rx = size * (0.28 - i * 0.032);

        const ry = size * (0.40 - i * 0.045);

        ctx.beginPath();

        ctx.ellipse(
            0,
            -size * 0.04,
            rx,
            ry,
            0.15,
            0,
            Math.PI * 1.8
        );

        ctx.stroke();

    }


    // Natural-looking ridge curves

    const curves = [
        [-65, 35, -90, -5, -55, -85, 0, -100],
        [65, 35, 90, -5, 55, -85, 0, -100],
        [-45, 65, -65, 35, -35, -20, 0, -45],
        [45, 65, 65, 35, 35, -20, 0, -45]
    ];

    curves.forEach(function(points) {

        ctx.beginPath();

        ctx.moveTo(points[0], points[1]);

        ctx.bezierCurveTo(
            points[2], points[3],
            points[4], points[5],
            points[6], points[7]
        );

        ctx.stroke();

    });

    ctx.restore();

}


// =====================================
// DRAW IDENTITY CARD
// =====================================

function drawIdentityCard() {

    const W = canvas.width;

    const H = canvas.height;

    ctx.clearRect(0, 0, W, H);


    // Lavender background

    const background = ctx.createLinearGradient(0, 0, W, H);

    background.addColorStop(0, "#f9f2ff");

    background.addColorStop(0.5, "#eadcf9");

    background.addColorStop(1, "#d7c2ef");

    ctx.fillStyle = background;

    ctx.fillRect(0, 0, W, H);


    // Decorative background sparkles

    ctx.fillStyle = "rgba(125, 88, 165, 0.12)";

    ctx.font = "24px Georgia";

    for (let x = 55; x < W; x += 110) {

        for (let y = 55; y < H; y += 100) {

            ctx.fillText("✦", x, y);

        }

    }


    // Outer silver and purple borders

    ctx.lineWidth = 9;

    roundedRect(
        18, 18, W - 36, H - 36,
        28, null, "#ffffff"
    );

    ctx.lineWidth = 4;

    roundedRect(
        30, 30, W - 60, H - 60,
        23, null, "#a98bc8"
    );

    ctx.lineWidth = 2;

    roundedRect(
        42, 42, W - 84, H - 84,
        19, null, "#ffffff"
    );


    // Header

    ctx.textAlign = "center";

    ctx.fillStyle = "#563578";

    ctx.font = "bold 48px Georgia";

    ctx.fillText("JELLY REPUBLIC", W / 2, 105);

    ctx.fillStyle = "#80629e";

    ctx.font = "bold 20px Georgia";

    ctx.fillText("JELLIEE IDENTITY CARD", W / 2, 145);

    ctx.font = "15px Georgia";

    ctx.fillText("FAN-MADE COLLECTOR CARD", W / 2, 173);


    // Header divider

    ctx.strokeStyle = "#b69bcf";

    ctx.lineWidth = 2;

    ctx.beginPath();

    ctx.moveTo(75, 190);

    ctx.lineTo(1125, 190);

    ctx.stroke();


    // Boom photo frame

    const photoX = 75;
    const photoY = 220;
    const photoW = 350;
    const photoH = 395;

    roundedRect(
        photoX - 10,
        photoY - 10,
        photoW + 20,
        photoH + 20,
        15,
        "#ffffff",
        "#a98bc8"
    );


    // Display uploaded or default image

    const image = uploadedImage ||
        (
            defaultBoomImage.complete &&
            defaultBoomImage.naturalWidth > 0
                ? defaultBoomImage
                : null
        );

    if (image) {

        drawImageCover(
            image,
            photoX,
            photoY,
            photoW,
            photoH
        );

    } else {

        ctx.fillStyle = "#d9c6ef";

        ctx.fillRect(
            photoX,
            photoY,
            photoW,
            photoH
        );

        ctx.fillStyle = "#65468e";

        ctx.textAlign = "center";

        ctx.font = "bold 42px Georgia";

        ctx.fillText(
            "BOOM",
            photoX + photoW / 2,
            photoY + 180
        );

        ctx.font = "24px Georgia";

        ctx.fillText(
            "THARATORN",
            photoX + photoW / 2,
            photoY + 225
        );

        ctx.font = "18px Georgia";

        ctx.fillText(
            "YOUR FAVOURITE JELLY",
            photoX + photoW / 2,
            photoY + 270
        );

    }


    // Photo caption

    ctx.textAlign = "center";

    ctx.fillStyle = "#68478d";

    ctx.font = "bold 18px Georgia";

    ctx.fillText(
        "BOOM THARATORN",
        photoX + photoW / 2,
        645
    );


    // Member details

    const textX = 475;

    const maxTextWidth = 470;

    function drawDetail(label, value,
