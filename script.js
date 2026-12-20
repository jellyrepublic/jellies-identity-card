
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

// Seven Jelly personalities — no fruit names!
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

const questionNumber = document.getElementById("questionNumber");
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

let currentQuestion = 0;
let selectedType = null;
let scores = Array(7).fill(0);
let finalResultIndex = 0;
let uploadedImage = null;
let memberNumber = Math.floor(1000 + Math.random() * 9000);

const defaultBoomImage = new Image();
defaultBoomImage.src = "boom-hero.jpg";

startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);
identityButton.addEventListener("click", openCardBuilder);
generateCardButton.addEventListener("click", generateCard);
downloadCardButton.addEventListener("click", downloadCard);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  currentQuestion = 0;
  scores = Array(7).fill(0);

  introArea.hidden = true;
  resultArea.hidden = true;
  quizArea.hidden = false;

  showQuestion();
}

function showQuestion() {
  const question = questions[currentQuestion];

  selectedType = null;
  nextButton.disabled = true;

  questionNumber.textContent =
    `QUESTION ${currentQuestion + 1} / ${questions.length}`;

  const progress = (currentQuestion / questions.length) * 100;
  progressBar.style.width = progress + "%";
  progressLabel.textContent = Math.round(progress) + "% completed";

  questionText.textContent = question.question;
  answerButtons.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.className = "answer-button";
    button.textContent = answer;

    button.addEventListener("click", () => {
      document.querySelectorAll(".answer-button").forEach(btn => {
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

function nextQuestion() {
  if (selectedType === null) return;

  scores[selectedType]++;

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizArea.hidden = true;
  resultArea.hidden = false;

  const highestScore = Math.max(...scores);
  const winners = [];

  scores.forEach((score, index) => {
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

function openCardBuilder() {
  resultArea.hidden = true;
  cardBuilder.hidden = false;

  jellyTitle.value = jellyResults[finalResultIndex].title;
}

function generateCard() {
  const name = jellyName.value.trim();

  if (!name) {
    alert("Please enter your Jelliee name first! 💜");
    jellyName.focus();
    return;
  }

  cardBuilder.hidden = true;
  cardArea.hidden = false;

  const file = boomPhoto.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function(event) {
      const image = new Image();

      image.onload = function() {
        uploadedImage = image;
        drawIdentityCard();
      };

      image.onerror = function() {
        alert("This picture could not be opened. Using the default photo instead.");
        uploadedImage = null;
        drawIdentityCard();
      };

      image.src = event.target.result;
    };

    reader.readAsDataURL(file);
  } else {
    uploadedImage = null;

    if (defaultBoomImage.complete && defaultBoomImage.naturalWidth > 0) {
      drawIdentityCard();
    } else {
      defaultBoomImage.onload = drawIdentityCard;
      defaultBoomImage.onerror = function() {
        drawIdentityCard();
      };
    }
  }
}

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
  ctx.roundRect(x, y, width, height, 20);
  ctx.clip();
  ctx.drawImage(image, sx, sy, sw, sh, x, y, width, height);
  ctx.restore();
}

function drawFingerprint(x, y) {
  ctx.save();
  ctx.strokeStyle = "rgba(111, 77, 151, 0.65)";
  ctx.lineWidth = 3;

  for (let i = 0; i < 10; i++) {
    ctx.beginPath();

    const width = 100 + i * 8;
    const height = 125 + i * 8;

    ctx.ellipse(
      x,
      y,
      width / 2,
      height / 2,
      0,
      0.2,
      Math.PI * 1.85
    );

    ctx.stroke();
  }

  ctx.restore();
}

function drawIdentityCard() {
  const W = canvas.width;
  const H = canvas.height;

  ctx.clearRect(0, 0, W, H);

  // Background
  const background = ctx.createLinearGradient(0, 0, W, H);
  background.addColorStop(0, "#f9f2ff");
  background.addColorStop(0.5, "#e9dcfa");
  background.addColorStop(1, "#d5c1ee");

  ctx.fillStyle = background;
  ctx.fillRect(0, 0, W, H);

  // Outer silver border
  roundedRect(18, 18, W - 36, H - 36, 30, null, "#ffffff");
  ctx.lineWidth = 8;
  roundedRect(29, 29, W - 58, H - 58, 25, null, "#a98bc8");

  // Header
  ctx.textAlign = "center";
  ctx.fillStyle = "#563578";
  ctx.font = "bold 43px Georgia";
  ctx.fillText("JELLY REPUBLIC", W / 2, 100);

  ctx.fillStyle = "#8a6aa9";
  ctx.font = "bold 20px Poppins, sans-serif";
  ctx.letterSpacing = "5px";
  ctx.fillText("FAN-MADE IDENTITY CARD", W / 2, 140);
  ctx.letterSpacing = "0px";

  // Decorative line
  ctx.strokeStyle = "#b69bcf";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(100, 170);
  ctx.lineTo(1100, 170);
  ctx.stroke();

  // Boom photo
  const image = uploadedImage ||
    (defaultBoomImage.complete && defaultBoomImage.naturalWidth > 0
      ? defaultBoomImage
      : null);

  roundedRect(75, 205, 390, 410, 25, "#ffffff", "#aa8bc9");

  if (image) {
    drawImageCover(image, 85, 215, 370, 390);
  } else {
    ctx.fillStyle = "#76539a";
    ctx.font = "bold 30px Georgia";
    ctx.textAlign = "center";
    ctx.fillText("BOOM", 270, 400);
    ctx.font = "18px Poppins";
    ctx.fillText("Add boom-hero.jpg", 270, 440);
  }

  // Photo label
  ctx.fillStyle = "#68478d";
  ctx.font = "bold 17px Poppins";
  ctx.textAlign = "center";
  ctx.fillText("BOOM THARATORN", 270, 655);

  // Details
  const x = 525;
  const valueX = 525;

  function drawDetail(label, value, y, maxWidth = 560) {
    ctx.textAlign = "left";
    ctx.fillStyle = "#9476ad";
    ctx.font = "bold 17px Poppins";
    ctx.fillText(label, x, y);

    ctx.fillStyle = "#42265f";
    ctx.font = "bold 25px Poppins";

    let displayValue = String(value || "");

    while (
      ctx.measureText(displayValue).width > maxWidth &&
      displayValue.length > 4
    ) {
      displayValue = displayValue.slice(0, -1);
    }

    if (displayValue !== value) {
      displayValue = displayValue.slice(0, -3) + "...";
    }

    ctx.fillText(displayValue, valueX, y + 34);
  }

  drawDetail("JELLIEE NAME", jellyName.value.trim().toUpperCase(), 235);
  drawDetail("JELLIEE TITLE", jellyTitle.value, 325);
  drawDetail("MEMBER ID", "JR-" + memberNumber, 415);
  drawDetail("OCCUPATION", jellyIdentity.value, 505, 570);

  // Loyalty status
  ctx.fillStyle = "#9476ad";
  ctx.font = "bold 17px Poppins";
  ctx.fillText("LOYALTY STATUS", x, 595);

  ctx.fillStyle = "#68478d";
  ctx.font = "bold 24px Georgia";
  ctx.fillText("FOREVER A JELLIEE", x, 630);

  // Fingerprint
  drawFingerprint(1015, 490);

  ctx.fillStyle = "#8765a8";
  ctx.textAlign = "center";
  ctx.font = "bold 13px Poppins";
  ctx.fillText("IDENTITY PRINT", 1015, 605);

  // Boom banner
  roundedRect(75, 690, 1050, 65, 18, "#634087", null);

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.font = "bold 34px Georgia";
  ctx.fillText("BOOM THARATORN — THAILAND", W / 2, 733);

  // Footer
  ctx.fillStyle = "#72518f";
  ctx.font = "17px Poppins";
  ctx.fillText("🪼   JELLY REPUBLIC   💜   JELLIES FOREVER   🪼", W / 2, 785);
}

function downloadCard() {
  const link = document.createElement("a");

  const safeName = jellyName.value
    .trim()
    .replace(/[^a-z0-9]/gi, "_");

  link.download = `${safeName}_Jelly_Identity_Card.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function restartQuiz() {
  currentQuestion = 0;
  scores = Array(7).fill(0);
  selectedType = null;
  uploadedImage = null;

  jellyName.value = "";
  jellyPhotoReset();

  cardArea.hidden = true;
  cardBuilder.hidden = true;
  resultArea.hidden = true;
  quizArea.hidden = true;
  introArea.hidden = false;

  memberNumber = Math.floor(1000 + Math.random() * 9000);
}

function jellyPhotoReset() {
  boomPhoto.value = "";
}
