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
const ctx = canvas ? canvas.getContext("2d") : null;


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
// Put boom-hero.jpg in the same folder
// as index.html and script.js.
// =====================================

const defaultBoomImage = new Image();
defaultBoomImage.src = "boom-hero.jpg";


// =====================================
// BUTTON EVENTS
// =====================================

function addButtonEvent(element, callback) {
  if (element) {
    element.addEventListener("click", callback);
  }
}

addButtonEvent(startButton, startQuiz);
addButtonEvent(nextButton, nextQuestion);
addButtonEvent(identityButton, openCardBuilder);
addButtonEvent(generateCardButton, generateCard);
addButtonEvent(downloadCardButton, downloadCard);
addButtonEvent(restartButton, restartQuiz);
addButtonEvent(restartFromCardButton, restartQuiz);

addButtonEvent(backToResultButton, function () {
  if (cardBuilder) cardBuilder.hidden = true;
  if (resultArea) resultArea.hidden = false;
});

addButtonEvent(editCardButton, function () {
  if (cardArea) cardArea.hidden = true;
  if (cardBuilder) cardBuilder.hidden = false;
});


// =====================================
// START QUIZ
// =====================================

function startQuiz() {
  currentQuestion = 0;
  scores = Array(7).fill(0);
  selectedType = null;

  if (introArea) introArea.hidden = true;
  if (resultArea) resultArea.hidden = true;
  if (cardBuilder) cardBuilder.hidden = true;
  if (cardArea) cardArea.hidden = true;

  if (quizArea) quizArea.hidden = false;

  showQuestion();

  if (quizArea) {
    quizArea.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}


// =====================================
// SHOW QUESTIONS
// =====================================

function showQuestion() {
  const question = questions[currentQuestion];

  if (!question) return;

  selectedType = null;

  if (nextButton) nextButton.disabled = true;

  if (questionNumber) {
    questionNumber.textContent =
      "QUESTION " + (currentQuestion + 1) +
      " / " + questions.length;
  }

  const progress = (currentQuestion / questions.length) * 100;

  if (progressBar) {
    progressBar.style.width = progress + "%";
  }

  if (progressLabel) {
    progressLabel.textContent =
      Math.round(progress) + "% completed";
  }

  if (questionText) {
    questionText.textContent = question.question;
  }

  if (!answerButtons) return;

  answerButtons.innerHTML = "";

  question.answers.forEach(function (answer, index) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "answer-button";
    button.textContent = answer;

    button.addEventListener("click", function () {
      answerButtons.querySelectorAll(".answer-button").forEach(function (btn) {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");

      selectedType = question.types[index];

      if (nextButton) nextButton.disabled = false;
    });

    answerButtons.appendChild(button);
  });

  if (nextButton) {
    nextButton.textContent =
      currentQuestion === questions.length - 1
        ? "See My Result 💜"
        : "Next Question";
  }
}


// =====================================
// NEXT QUESTION
// =====================================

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


// =====================================
// SHOW RESULT
// =====================================

function showResult() {
  if (quizArea) quizArea.hidden = true;
  if (resultArea) resultArea.hidden = false;

  const highestScore = Math.max(...scores);
  const winners = [];

  scores.forEach(function (score, index) {
    if (score === highestScore) {
      winners.push(index);
    }
  });

  finalResultIndex =
    winners[Math.floor(Math.random() * winners.length)];

  const result = jellyResults[finalResultIndex];

  if (resultName) resultName.textContent = result.name;
  if (resultDescription) resultDescription.textContent = result.description;

  if (progressBar) progressBar.style.width = "100%";
  if (progressLabel) progressLabel.textContent = "100% completed";

  if (resultArea) {
    resultArea.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}


// =====================================
// OPEN CARD BUILDER
// =====================================

function openCardBuilder() {
  if (resultArea) resultArea.hidden = true;
  if (cardBuilder) cardBuilder.hidden = false;
  if (cardArea) cardArea.hidden = true;

  if (jellyTitle) {
    jellyTitle.value = jellyResults[finalResultIndex].title;
  }

  if (cardBuilder) {
    cardBuilder.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}


// =====================================
// GENERATE CARD
// =====================================

function generateCard() {
  if (!jellyName || !jellyTitle || !boomPhoto) return;

  const name = jellyName.value.trim();

  if (name === "") {
    alert("Please enter your Jelliee Name first! 💜");
    jellyName.focus();
    return;
  }

  if (!canvas || !ctx) {
    alert("The identity card canvas could not be found.");
    return;
  }

  jellyTitle.value = jellyResults[finalResultIndex].title;

  const file = boomPhoto.files && boomPhoto.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function (event) {
      const image = new Image();

      image.onload = function () {
        uploadedImage = image;
        showGeneratedCard();
      };

      image.onerror = function () {
        alert("This picture could not be opened. Please try another image.");
      };

      image.src = event.target.result;
    };

    reader.onerror = function () {
      alert("Could not read this image. Please try again.");
    };

    reader.readAsDataURL(file);
  } else {
    uploadedImage = null;

    if (defaultBoomImage.complete && defaultBoomImage.naturalWidth > 0) {
      showGeneratedCard();
    } else {
      defaultBoomImage.onload = showGeneratedCard;
      defaultBoomImage.onerror = function () {
        showGeneratedCard();
      };
    }
  }
}


// =====================================
// SHOW GENERATED CARD
// =====================================

function showGeneratedCard() {
  drawIdentityCard();

  if (cardBuilder) cardBuilder.hidden = true;
  if (cardArea) {
    cardArea.hidden = false;

    cardArea.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}


// =====================================
// DRAW ROUNDED RECTANGLE
// =====================================

function roundedRect(x, y, width, height, radius, fill, stroke) {
  ctx.beginPath();

  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(x, y, width, height, radius);
  } else {
    const r = Math.min(radius, width / 2, height / 2);

    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
  }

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
// DRAW ROUNDED PATH FOR IMAGE CLIPPING
// =====================================

function roundedRectPath(x, y, width, height, radius) {
  ctx.beginPath();

  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(x, y, width, height, radius);
  } else {
    const r = Math.min(radius, width / 2, height / 2);

    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width - r, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
  }

  ctx.closePath();
}


// =====================================
// DRAW IMAGE WITH COVER FIT
// =====================================

function drawImageCover(image, x, y, width, height) {
  if (!image || !image.width || !image.height) return;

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
  roundedRectPath(x, y, width, height, 15);
  ctx.clip();

  ctx.drawImage(
    image,
    sx, sy, sw, sh,
    x, y, width, height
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
// DECORATIVE FINGERPRINT
// =====================================

function drawFingerprint(centerX, centerY, size) {
  ctx.save();
  ctx.translate(centerX, centerY);

  ctx.strokeStyle = "#77549a";
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (let i = 0; i < 13; i++) {
    const scale = 1 - i * 0.065;

    if (scale < 0.22) continue;

    ctx.beginPath();

    ctx.ellipse(
      0, 0,
      size * 0.62 * scale,
      size * 0.82 * scale,
      0,
      Math.PI * 0.12,
      Math.PI * 1.88
    );

    ctx.stroke();
  }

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

  const curves = [
    [-65, 35, -90, -5, -55, -85, 0, -100],
    [65, 35, 90, -5, 55, -85, 0, -100],
    [-45, 65, -65, 35, -35, -20, 0, -45],
    [45, 65, 65, 35, 35, -20, 0, -45]
  ];

  curves.forEach(function (points) {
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
// DRAW DETAIL ON IDENTITY CARD
// =====================================

function drawDetail(label, value, x, y, maxWidth) {
  ctx.textAlign = "left";

  ctx.fillStyle = "#9879b5";
  ctx.font = "bold 17px Arial";
  ctx.fillText(label.toUpperCase(), x, y);

  ctx.fillStyle = "#4f326e";
  ctx.font = "bold 25px Arial";

  fitText(
    String(value || "JELLY"),
    x,
    y + 38,
    maxWidth,
    25,
    "Arial"
  );

  ctx.strokeStyle = "#c4acd9";
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.moveTo(x, y + 53);
  ctx.lineTo(x + maxWidth, y + 53);
  ctx.stroke();
}


// =====================================
// DRAW IDENTITY CARD
// =====================================

function drawIdentityCard() {
  const W = canvas.width;
  const H = canvas.height;

  ctx.clearRect(0, 0, W, H);

  // Background
  const background = ctx.createLinearGradient(0, 0, W, H);
  background.addColorStop(0, "#f9f2ff");
  background.addColorStop(0.5, "#eadcf9");
  background.addColorStop(1, "#d7c2ef");

  ctx.fillStyle = background;
  ctx.fillRect(0, 0, W, H);

  // Background sparkles
  ctx.fillStyle = "rgba(125, 88, 165, 0.12)";
  ctx.font = "24px Georgia";

  for (let x = 55; x < W; x += 110) {
    for (let y = 55; y < H; y += 100) {
      ctx.fillText("✦", x, y);
    }
  }

  // Outer borders
  ctx.lineWidth = 9;
  roundedRect(18, 18, W - 36, H - 36, 28, null, "#ffffff");

  ctx.lineWidth = 4;
  roundedRect(30, 30, W - 60, H - 60, 23, null, "#9879b5");

  // Header
  ctx.textAlign = "center";
  ctx.fillStyle = "#583779";
  ctx.font = "bold 43px Georgia";
  ctx.fillText("JELLY REPUBLIC", W / 2, 105);

  ctx.fillStyle = "#9879b5";
  ctx.font = "bold 19px Arial";
  ctx.fillText("OFFICIAL JELLY COMMUNITY IDENTITY", W / 2, 143);

  // Decorative line
  ctx.strokeStyle = "#b69acb";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.lineTo(W - 75, 170);
  ctx.stroke();

  // Photo frame
  const photoX = 85;
  const photoY = 220;
  const photoW = 380;
  const photoH = 430;

  ctx.fillStyle = "#ffffff";
  roundedRect(
    photoX - 10,
    photoY - 10,
    photoW + 20,
    photoH + 20,
    22,
    "#ffffff",
    "#b69acb"
  );

  const imageToDraw =
    uploadedImage ||
    (defaultBoomImage.complete && defaultBoomImage.naturalWidth > 0
      ? defaultBoomImage
      : null);
  if (imageToDraw) {
    drawImageCover(imageToDraw, photoX, photoY, photoW, photoH);
  } else {
    ctx.fillStyle = "#e9dcf5";
    roundedRect(photoX, photoY, photoW, photoH, 15, "#e9dcf5");

    ctx.textAlign = "center";
    ctx.fillStyle = "#77549a";
    ctx.font = "bold 28px Arial";
    ctx.fillText("BOOM", photoX + photoW / 2, photoY + 190);
    ctx.font = "20px Arial";
    ctx.fillText("THARATORN", photoX + photoW / 2, photoY + 230);
  }

  // Photo caption
  ctx.textAlign = "center";
  ctx.fillStyle = "#583779";
  ctx.font = "bold 22px Arial";
  ctx.fillText("BOOM THARATORN", photoX + photoW / 2, 690);

  // Member information
  const infoX = 535;
  const infoWidth = 570;
  drawDetail(
    "JELLIEE NAME",
    jellyName ? jellyName.value.trim() : "JELLY",
    infoX,
    245,
    infoWidth
  );

  drawDetail(
    "JELLIEE TITLE",
    jellyTitle ? jellyTitle.value : jellyResults[finalResultIndex].title,
    infoX,
    345,
    infoWidth
  );

  const identityValue =
    jellyIdentity && jellyIdentity.value
      ? jellyIdentity.options[jellyIdentity.selectedIndex].text
      : "JELLY";

  drawDetail(
    "JELLIEE IDENTITY",
    identityValue,
    infoX,
    445,
    infoWidth
  );
  drawDetail(
    "MEMBER NUMBER",
    "JR-" + memberNumber,
    infoX,
    545,
    infoWidth
  );

  // Fingerprint
  drawFingerprint(1000, 680, 65);

  ctx.textAlign = "center";
  ctx.fillStyle = "#77549a";
  ctx.font = "bold 15px Arial";
  ctx.fillText("JELLY PRINT", 1000, 765);

  // Footer
  ctx.textAlign = "center";
  ctx.fillStyle = "#76518f";
  ctx.font = "bold 16px Arial";
  ctx.fillText(
    "UNOFFICIAL FAN-MADE CARD • NOT ISSUED OR ENDORSED BY BOOM",
    W / 2,
    755
  );
}

// =====================================
// DOWNLOAD IDENTITY CARD
// =====================================

function downloadCard() {
  if (!canvas) {
    alert("The identity card could not be found.");
    return;
  }

  try {
    const link = document.createElement("a");

    link.download = "Jellies-Identity-Card.png";
    link.href = canvas.toDataURL("image/png");

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    alert("The card could not be downloaded. Please try again.");
  }
}


// =====================================
// RESTART QUIZ
// =====================================

function restartQuiz() {
  currentQuestion = 0;
  selectedType = null;
  scores = Array(7).fill(0);
  finalResultIndex = 0;
  uploadedImage = null;

  memberNumber = Math.floor(1000 + Math.random() * 9000);

  if (introArea) introArea.hidden = false;
  if (quizArea) quizArea.hidden = true;
  if (resultArea) resultArea.hidden = true;
  if (cardBuilder) cardBuilder.hidden = true;
  if (cardArea) cardArea.hidden = true;

  if (jellyName) jellyName.value = "";
  if (jellyTitle) jellyTitle.value = "";

  if (boomPhoto) boomPhoto.value = "";

  if (progressBar) progressBar.style.width = "0%";
  if (progressLabel) progressLabel.textContent = "0% completed";

  if (nextButton) nextButton.disabled = true;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
