// ===============================
// BOOM JELLY QUIZ QUESTIONS
// ===============================

const questions = [

    {
        question: "Boom suddenly posts a new picture. What's your reaction?",
        answers: [
            "Save it before even liking it.",
            "Zoom in like I'm investigating a crime.",
            "Scream, repost and disappear.",
            "Stare at it for the next 45 minutes."
        ],
        types: [0, 5, 6, 3]
    },

    {
        question: "You get one whole day with Boom. What are you doing?",
        answers: [
            "Talking to him about absolutely everything.",
            "Taking a million pictures together.",
            "Following him around like a lost puppy.",
            "Trying to act normal and failing immediately."
        ],
        types: [4, 6, 2, 5]
    },

    {
        question: "Why do you like Boom so much?",
        answers: [
            "His smile. It fixes my entire day.",
            "His personality and adorable energy.",
            "His acting and talent.",
            "The obsession with his abs. I'm not even sorry."
        ],
        types: [4, 0, 3, 7]
    },

    {
        question: "Boom hasn't posted anything for days. What do you do?",
        answers: [
            "Wait patiently. I respect his peace.",
            "Check his social media every five minutes.",
            "Start missing him dramatically.",
            "Become an unpaid detective looking for updates."
        ],
        types: [1, 5, 4, 2]
    },

    {
        question: "Boom is going live. What's your first move?",
        answers: [
            "Cancel everything. This is an emergency.",
            "Get snacks and prepare for the live.",
            "Start screaming in the group chat.",
            "Watch quietly and admire him."
        ],
        types: [2, 4, 6, 1]
    },

    {
        question: "Which Boom moment would you replay forever?",
        answers: [
            "His cutest smile.",
            "His funniest chaotic moments.",
            "His most handsome pictures.",
            "His acting scenes that made me emotional."
        ],
        types: [0, 5, 7, 3]
    },

    {
        question: "Boom says hello to you. What happens next?",
        answers: [
            "I forget how to speak.",
            "I smile for the next three business years.",
            "I tell everyone I know.",
            "I ask him for a picture and try to stay alive."
        ],
        types: [1, 4, 6, 2]
    }

];


// ===============================
// JELLY PERSONALITIES
// ===============================

const jellyResults = [

    {
        name: "Strawberry Jelly 🍓",
        description: "Sweet, affectionate and full of love. You support Boom with your whole heart."
    },

    {
        name: "Blueberry Jelly 🫐",
        description: "Calm, thoughtful and observant. You quietly notice every little Boom detail."
    },

    {
        name: "Mango Jelly 🥭",
        description: "Energetic, adventurous and playful. Every Boom update becomes an event."
    },

    {
        name: "Grape Jelly 🍇",
        description: "Creative, dreamy and imaginative. Your mind is permanently in the Boom universe."
    },

    {
        name: "Peach Jelly 🍑",
        description: "Gentle, caring and comforting. Your love and support for Boom are endless."
    },

    {
        name: "Lemon Jelly 🍋",
        description: "Witty, curious and spontaneous. You always have something to say about Boom."
    },

    {
        name: "Watermelon Jelly 🍉",
        description: "Cheerful, sociable and lively. You bring the whole Jelly community together."
    },

    {
        name: "Cherry Jelly 🍒",
        description: "Bold, passionate and determined. Nobody can compete with your dedication."
    }

];


// ===============================
// ELEMENTS
// ===============================

const startButton = document.getElementById("startButton");
const quizArea = document.getElementById("quizArea");
const introArea = document.getElementById("introArea");

const questionText = document.getElementById("questionText");
const questionNumber = document.getElementById("questionNumber");
const progressBar = document.getElementById("progressBar");

const answerButtons = document.getElementById("answerButtons");
const nextButton = document.getElementById("nextButton");

const resultArea = document.getElementById("resultArea");
const resultName = document.getElementById("resultName");
const resultDescription = document.getElementById("resultDescription");

const restartButton = document.getElementById("restartButton");

const jellyName = document.getElementById("jellyName");
const jellyTitle = document.getElementById("jellyTitle");
const jellyIdentity = document.getElementById("jellyIdentity");

const boomPhoto = document.getElementById("boomPhoto");

const generateCardButton = document.getElementById("generateCardButton");
const cardArea = document.getElementById("cardArea");

const identityCanvas = document.getElementById("identityCanvas");
const ctx = identityCanvas.getContext("2d");

const downloadCardButton = document.getElementById("downloadCardButton");


// ===============================
// QUIZ VARIABLES
// ===============================

let currentQuestion = 0;

let scores = [0, 0, 0, 0, 0, 0, 0, 0];

let selectedAnswer = null;

let finalResultIndex = 0;


// ===============================
// START QUIZ
// ===============================

startButton.addEventListener("click", function() {

    introArea.style.display = "none";

    quizArea.style.display = "block";

    showQuestion();

});


// ===============================
// SHOW QUESTIONS
// ===============================

function showQuestion() {

    const current = questions[currentQuestion];

    questionText.textContent = current.question;

    questionNumber.textContent =
        "QUESTION " + (currentQuestion + 1) + " OF " + questions.length;

    progressBar.style.width =
        ((currentQuestion + 1) / questions.length * 100) + "%";

    answerButtons.innerHTML = "";

    selectedAnswer = null;

    nextButton.disabled = true;

    current.answers.forEach(function(answer, index) {

        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", function() {

            selectedAnswer = current.types[index];

            document.querySelectorAll("#answerButtons button")
                .forEach(function(btn) {

                    btn.classList.remove("selected");

                });

            button.classList.add("selected");

            nextButton.disabled = false;

        });

        answerButtons.appendChild(button);

    });

}


// ===============================
// NEXT BUTTON AND RESULT
// ===============================

nextButton.addEventListener("click", function() {

    if (selectedAnswer === null) {
        return;
    }

    scores[selectedAnswer]++;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// ===============================
// SHOW RESULT
// ===============================

function showResult() {

    let highestScore = Math.max(...scores);

    finalResultIndex = scores.indexOf(highestScore);

    quizArea.style.display = "none";

    resultArea.style.display = "block";

    resultName.textContent = jellyResults[finalResultIndex].name;

    resultDescription.textContent =
        jellyResults[finalResultIndex].description;

    cardArea.style.display = "none";

}


// ===============================
// GENERATE IDENTITY CARD
// ===============================

generateCardButton.addEventListener("click", function() {

    const name = jellyName.value.trim();

    const title = jellyTitle.value.trim();

    const identity = jellyIdentity.value;

    if (name === "") {

        alert("Please enter your Jelly name first! 💜");

        jellyName.focus();

        return;

    }

    if (title === "") {

        alert("Please enter your title!");

        jellyTitle.focus();

        return;

    }

    const file = boomPhoto.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function(event) {

            const photo = new Image();

            photo.onload = function() {

                drawIdentityCard(name, title, identity, photo);

            };

            photo.src = event.target.result;

        };

        reader.readAsDataURL(file);

    } else {

        drawIdentityCard(name, title, identity, null);

    }

});


// ===============================
// DRAW IDENTITY CARD
// ===============================

function drawIdentityCard(name, title, identity, photo) {

    const canvas = identityCanvas;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // Main background

    const gradient = ctx.createLinearGradient(0, 0, width, height);

    gradient.addColorStop(0, "#2e1b50");
    gradient.addColorStop(0.5, "#60418c");
    gradient.addColorStop(1, "#b49bdb");

    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, width, height);


    // Decorative border

    ctx.strokeStyle = "#e6d9ff";
    ctx.lineWidth = 5;

    ctx.strokeRect(15, 15, width - 30, height - 30);

    ctx.strokeStyle = "#bfa9e8";
    ctx.lineWidth = 2;

    ctx.strokeRect(27, 27, width - 54, height - 54);


    // Header

    ctx.fillStyle = "#f4eaff";

    ctx.font = "bold 37px Arial";

    ctx.fillText("JELLY REPUBLIC", 50, 85);

    ctx.font = "bold 18px Arial";

    ctx.fillText("JELLY IDENTITY CARD", 52, 120);


    // Fan-made label

    ctx.fillStyle = "#d9c8f4";

    ctx.font = "bold 15px Arial";

    ctx.fillText("FAN-MADE COLLECTOR CARD", 52, 155);


    // Silver divider

    ctx.fillStyle = "#d8c9ee";

    ctx.fillRect(50, 177, 900, 3);


    // Boom picture frame

    const photoX = 55;
    const photoY = 210;
    const photoW = 310;
    const photoH = 310;

    ctx.fillStyle = "#eee4ff";

    ctx.fillRect(photoX - 7, photoY - 7, photoW + 14, photoH + 14);

    if (photo) {

        ctx.save();

        ctx.beginPath();

        ctx.rect(photoX, photoY, photoW, photoH);

        ctx.clip();

        const scale = Math.max(
            photoW / photo.width,
            photoH / photo.height
        );

        const scaledWidth = photo.width * scale;
        const scaledHeight = photo.height * scale;

        const x = photoX + (photoW - scaledWidth) / 2;
        const y = photoY + (photoH - scaledHeight) / 2;

        ctx.drawImage(photo, x, y, scaledWidth, scaledHeight);

        ctx.restore();

    } else {

        ctx.fillStyle = "#d8c6f2";

        ctx.fillRect(photoX, photoY, photoW, photoH);

        ctx.fillStyle = "#65468e";

        ctx.textAlign = "center";

        ctx.font = "bold 26px Arial";

        ctx.fillText("BOOM", photoX + photoW / 2, photoY + 135);

        ctx.font = "20px Arial";

        ctx.fillText("THARATORN", photoX + photoW / 2, photoY + 175);

        ctx.font = "15px Arial";

        ctx.fillText("YOUR FAVOURITE JELLY", photoX + photoW / 2, photoY + 215);

        ctx.textAlign = "left";

    }


    // Member information

    const textX = 405;

    ctx.fillStyle = "#ffffff";

    ctx.font = "bold 16px Arial";

    ctx.fillText("JELLY NAME", textX, 230);

    ctx.font = "bold 31px Arial";

    ctx.fillText(name.substring(0, 22), textX, 270);


    ctx.font = "bold 16px Arial";

    ctx.fillText("YOUR TITLE", textX, 325);

    ctx.font = "22px Arial";

    ctx.fillText(title.substring(0, 30), textX, 360);


    ctx.font = "bold 16px Arial";

    ctx.fillText("YOUR IDENTITY", textX, 415);

    ctx.font = "19px Arial";

    ctx.fillText(identity.substring(0, 30), textX, 450);


    // Jelly personality

    ctx.font = "bold 15px Arial";

    ctx.fillText("JELLY TYPE", textX, 495);

    ctx.font = "19px Arial";

    ctx.fillText(
        jellyResults[finalResultIndex].name,
        textX,
        525
    );


    // Realistic-looking decorative fingerprint

    drawFingerprint(790, 455, 115, 115);


    // Fingerprint label

    ctx.fillStyle = "#f5eaff";

    ctx.font = "bold 12px Arial";

    ctx.textAlign = "center";

    ctx.fillText("JELLY PRINT", 790, 580);

    ctx.textAlign = "left";


    // Bottom card details

    ctx.fillStyle = "#e7d8ff";

    ctx.font = "bold 14px Arial";

    ctx.fillText("BOOM THARATORN — THAILAND", 55, 575);


    // Small decorative seal

    ctx.beginPath();

    ctx.arc(920, 100, 30, 0, Math.PI * 2);

    ctx.fillStyle = "#d8c5f3";

    ctx.fill();

    ctx.fillStyle = "#503475";

    ctx.textAlign = "center";

    ctx.font = "bold 23px Arial";

    ctx.fillText("J", 920, 108);

    ctx.textAlign = "left";


    // Show the card

    cardArea.style.display = "block";

    cardArea.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ===============================
// FINGERPRINT DESIGN
// ===============================

function drawFingerprint(centerX, centerY, radiusX, radiusY) {

    ctx.save();

    ctx.translate(centerX, centerY);

    ctx.strokeStyle = "#f0e4ff";

    ctx.lineWidth = 2.5;

    ctx.lineCap = "round";


    // Multiple curved fingerprint ridges

    for (let i = 0; i < 15; i++) {

        const rx = radiusX - i * 5;

        const ry = radiusY - i * 5;

        if (rx <= 5 || ry <= 5) {
            continue;
        }

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            rx,
            ry,
            0,
            0.15,
            Math.PI * 1.85
        );

        ctx.stroke();

    }


    // Inner fingerprint curves

    for (let i = 0; i < 7; i++) {

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            35 - i * 3,
            48 - i * 4,
            0.2,
            0,
            Math.PI * 1.8
        );

        ctx.stroke();

    }


    // Small curved fingerprint details

    ctx.beginPath();

    ctx.moveTo(-65, 10);

    ctx.bezierCurveTo(
        -85, -30,
        -40, -95,
        0, -85
    );

    ctx.stroke();


    ctx.beginPath();

    ctx.moveTo(65, 15);

    ctx.bezierCurveTo(
        85, -20,
        45, -90,
        5, -85
    );

    ctx.stroke();


    ctx.restore();

}


// ===============================
// DOWNLOAD IDENTITY CARD
// ===============================

downloadCardButton.addEventListener("click", function() {

    const link = document.createElement("a");

    link.download = "My-Jelly-Republic-ID.png";

    link.href = identityCanvas.toDataURL("image/png");

    link.click();

});


// ===============================
// PLAY AGAIN
// ===============================

restartButton.addEventListener("click", function() {

    currentQuestion = 0;

    scores = [0, 0, 0, 0, 0, 0, 0, 0];

    selectedAnswer = null;

    jellyName.value = "";

    jellyTitle.value = "";

    jellyIdentity.selectedIndex = 0;

    boomPhoto.value = "";

    cardArea.style.display = "none";

    resultArea.style.display = "none";

    quizArea.style.display = "block";

    showQuestion();

});
