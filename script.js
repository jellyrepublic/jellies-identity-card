
// ==========================================
// WHAT TYPE OF JELLY ARE YOU? 🎀
// ==========================================


// 1. HTML ELEMENTS

const startButton = document.getElementById("startButton");
const introArea = document.getElementById("introArea");
const quizArea = document.getElementById("quizArea");

const questionText = document.getElementById("questionText");
const questionImage = document.getElementById("questionImage");
const answerButtons = document.getElementById("answerButtons");
const questionCounter = document.getElementById("questionCounter");
const progressBar = document.getElementById("progressBar");
const nextButton = document.getElementById("nextButton");

const resultArea = document.getElementById("resultArea");
const resultName = document.getElementById("resultName");
const resultDescription = document.getElementById("resultDescription");
const restartButton = document.getElementById("restartButton");


// 2. QUIZ QUESTIONS

const questions = [

{
question: "What does your perfect weekend look like?",
image: "",
answers: [
"Sleeping until my ancestors get worried.",
"Going out with friends and causing chaos.",
"Staying home with snacks and my favourite shows.",
"Trying something new and spontaneous."
],
types: [1, 6, 4, 5]
},

{
question: "You wake up and discover Boom has posted 15 stories. What do you do?",
image: "",
answers: [
"Cancel all responsibilities. This is an emergency.",
"Watch them in order like a religious ritual.",
"Screenshot everything. Evidence must be preserved.",
"Call the Jelly group chat. WE HAVE WORK TO DO."
],
types: [4, 6, 3, 5]
},

{
question: "Your friends describe you in one sentence.",
image: "",
answers: [
"The walking comedy show.",
"The therapist nobody asked for.",
"The quiet one with 500 thoughts.",
"The chaotic one who needs adult supervision."
],
types: [5, 4, 1, 2]
},

{
question: "Boom replies to your comment. What's your reaction?",
image: "",
answers: [
"Screenshot it and start planning our wedding. 🤡",
"Stare at my phone like it just proposed.",
"Reply HAHAHA while internally screaming.",
"Disappear for 3–5 business days."
],
types: [0, 4, 5, 1]
},

{
question: "Your phone storage is full. What do you delete?",
image: "",
answers: [
"Apps. Boom stays.",
"Old assignments. Priorities.",
"Random family pictures. Sorry.",
"NOTHING. I'll buy another phone."
],
types: [3, 0, 2, 4]
},

{
question: "Someone asks why you like Boom so much.",
image: "",
answers: [
"Do you have 6 hours? I'll explain.",
"His face card. Next question.",
"His talent, personality, EVERYTHING.",
"I don't choose the obsession. The obsession chooses me."
],
types: [5, 7, 2, 0]
},

{
question: "Someone gives you a completely free day. What's your first instinct?",
image: "",
answers: [
"Sleep until my ancestors get worried.",
"Go out and make questionable memories.",
"Stay home, order food and watch something.",
"Start 10 hobbies and finish absolutely none."
],
types: [1, 5, 6, 3]
},

{
question: "You accidentally meet Boom in real life.",
image: "",
answers: [
"Forget my name, age and nationality.",
"Say I love your work 17 times.",
"Wave like a malfunctioning traffic signal.",
"Ask for a picture and immediately forget how cameras work."
],
types: [4, 2, 5, 3]
},

{
question: "Your friend says they're not a Jelly.",
image: "",
answers: [
"Give them a compulsory Boom introduction.",
"Send one edit. Just one. (Lies.)",
"Prepare a 47-slide presentation.",
"Respect their decision while secretly planning their conversion."
],
types: [5, 7, 1, 0]
},

{
question: "Boom uploads a new picture while you're studying.",
image: "",
answers: [
"Close the book. Education can wait.",
"Look at it once. Then 86 more times.",
"Save it and return to studying. (Never return.)",
"Make it my wallpaper before reading the caption."
],
types: [0, 4, 3, 7]
},

{
question: "You're watching your favourite Boom series for the 19th time.",
image: "",
answers: [
"Still surprised by every plot twist.",
"Here for Boom. The plot is a bonus.",
"Memorised every dialogue. Ask me anything.",
"I don't watch the series. I live there."
],
types: [6, 7, 1, 2]
},

{
question: "The Jelly group chat asks, 'Who wants to be normal today?'",
image: "",
answers: [
"Absolutely not.",
"Define normal.",
"Send a Boom picture.",
"Leave the group chat and rejoin as a bigger problem."
],
types: [0, 1, 3, 5]
},

{
question: "Boom announces a new project.",
image: "",
answers: [
"Start a countdown immediately.",
"Investigate every tiny detail like a detective.",
"Inform the entire Jelly population.",
"Already emotionally attached to a project that hasn't aired."
],
types: [6, 1, 5, 4]
},

{
question: "Your biggest red flag as a Jelly is...",
image: "",
answers: [
"I can turn ANY conversation into Boom.",
"I have 900 pictures and no storage.",
"I defend a fictional scenario that hasn't even happened.",
"I say 'last edit' and lose another hour."
],
types: [5, 3, 0, 6]
},

{
question: "Choose your official Jelly superpower.",
image: "",
answers: [
"Teleport directly to Boom's latest update.",
"Detect a new Boom post within 0.2 seconds.",
"Turn every conversation into a Boom discussion.",
"Remain delusional even when reality sends warnings."
],
types: [0, 1, 5, 2]
}

];


// 3. JELLY PERSONALITIES

const jellyResults = [

{
name: "CEO of Boom Delulu 🤡",
description: "Reality? Never heard of her. You run a whole imaginary relationship department and Boom is your full-time obsession.",
occupation: "Chief Delulu Officer"
},

{
name: "Boom's Unpaid FBI Agent 🕵️",
description: "You notice every little detail, investigate every post and somehow know things before anyone else.",
occupation: "Boom Investigation Specialist"
},

{
name: "Boom's Self-Appointed Wife 💅",
description: "You have already planned the wedding, picked the outfit and claimed your title. Nobody asked, but here you are!",
occupation: "Professional Wife Material"
},

{
name: "Boom Screenshot Hoarder 📸",
description: "Your gallery is basically a Boom museum. Every smile, every selfie and every moment deserves to be saved.",
occupation: "Chief Screenshot Collector"
},

{
name: "Down Bad for Boom 🫠",
description: "One smile and you're gone. One photo and you're screaming. There is absolutely no recovery from this.",
occupation: "Full-Time Boom Admirer"
},

{
name: "Boom's Full-Time PR Manager 🗣️",
description: "You defend, promote and appreciate Boom like it's your actual job. Your contract is unpaid but your dedication is unmatched.",
occupation: "Boom Appreciation Manager"
},

{
name: "Boom Series Rewatch Addict 🎬",
description: "You have watched the series so many times that you know every scene, every line and every little detail.",
occupation: "Series Rewatch Specialist"
},

{
name: "Victim of Tharatorn's Face Card 💀",
description: "You came for a casual scroll but his face card destroyed your peace. There is no cure.",
occupation: "Face Card Victim"
}

];


// 4. QUIZ VARIABLES

let currentQuestion = 0;
let scores = [0, 0, 0, 0, 0, 0, 0, 0];
let selectedAnswer = null;

let resultIndex = 0;
let boomPhoto = null;


// 5. START QUIZ

startButton.addEventListener("click", function() {

introArea.style.display = "none";
quizArea.style.display = "block";
resultArea.style.display = "none";

currentQuestion = 0;
scores = [0, 0, 0, 0, 0, 0, 0, 0];
selectedAnswer = null;
boomPhoto = null;

nextButton.disabled = true;

showQuestion();

});


// 6. SHOW QUESTIONS

function showQuestion() {

const current = questions[currentQuestion];

questionCounter.textContent =
"Question " + (currentQuestion + 1) + " of " + questions.length;

progressBar.style.width =
((currentQuestion + 1) / questions.length * 100) + "%";

questionText.textContent = current.question;

if (current.image) {

questionImage.src = current.image;
questionImage.style.display = "block";

} else {

questionImage.removeAttribute("src");
questionImage.style.display = "none";

}

answerButtons.innerHTML = "";

current.answers.forEach(function(answer, index) {

const button = document.createElement("button");

button.textContent = answer;

button.addEventListener("click", function() {

selectedAnswer = current.types[index];

document.querySelectorAll("#answerButtons button").forEach(function(btn) {
btn.style.background = "#c9b6f5";
});

button.style.background = "#9370db";

nextButton.disabled = false;

});

answerButtons.appendChild(button);

});

}


// 7. NEXT QUESTION

nextButton.addEventListener("click", function() {

if (selectedAnswer === null) {
return;
}

scores[selectedAnswer]++;

currentQuestion++;

if (currentQuestion < questions.length) {

selectedAnswer = null;
nextButton.disabled = true;

showQuestion();

} else {

showResult();

}

});


// 8. ID CARD STYLING

const cardStyles = document.createElement("style");

cardStyles.textContent = `

#jellyCardBuilder {
    margin-top: 25px;
    padding: 20px;
    background: #f0e8fc;
    border: 2px solid #c4a9e8;
    border-radius: 18px;
    color: #493071;
    text-align: center;
}

#jellyCardBuilder h2 {
    color: #593786;
    margin-bottom: 12px;
}

#jellyCardBuilder p {
    color: #684c8c;
    margin-bottom: 15px;
}

#boomPhotoInput {
    display: block;
    width: 100%;
    padding: 12px;
    margin: 15px 0;
    background: white;
    border: 1px dashed #9271bd;
    border-radius: 10px;
    color: #493071;
}

#generateCardButton,
#downloadCardButton {
    display: block;
    width: 100%;
    margin-top: 15px;
    padding: 14px;
    border: none;
    border-radius: 25px;
    background: #7651a5;
    color: white;
    font-weight: bold;
    cursor: pointer;
}

#downloadCardButton {
    background: #513176;
}

#jellyCardCanvas {
    display: none;
    width: 100%;
    height: auto;
    margin-top: 20px;
    border-radius: 12px;
    border: 2px solid #b69bdc;
}

#photoMessage {
    font-size: 13px;
    color: #7651a5;
}

`;

document.head.appendChild(cardStyles);


// 9. CREATE ID CARD SECTION

const cardBuilder = document.createElement("div");

cardBuilder.id = "jellyCardBuilder";

cardBuilder.innerHTML = `

<h2>YOUR JELLY ID AWAITS! 🎀</h2>

<p>
Your Jelly personality has been identified!
Now create your own Jelly Republic ID.
</p>

<h3>♡ Choose your favourite Boom picture ♡</h3>

<p>
Upload a picture from your gallery.
This step is optional.
</p>

<input
type="file"
id="boomPhotoInput"
accept="image/*"
>

<p id="photoMessage">
No picture selected yet.
</p>

<button id="generateCardButton">
♡ GENERATE MY IDENTITY CARD ♡
</button>

<canvas id="jellyCardCanvas" width="1200" height="800"></canvas>

<button id="downloadCardButton" style="display:none;">
♡ DOWNLOAD MY JELLY ID ♡
</button>

`;

resultArea.insertBefore(cardBuilder, restartButton);


// 10. PHOTO UPLOAD

const boomPhotoInput = document.getElementById("boomPhotoInput");

const photoMessage = document.getElementById("photoMessage");

const generateCardButton = document.getElementById("generateCardButton");

const downloadCardButton = document.getElementById("downloadCardButton");

const jellyCardCanvas = document.getElementById("jellyCardCanvas");

const ctx = jellyCardCanvas.getContext("2d");


boomPhotoInput.addEventListener("change", function() {

const file = boomPhotoInput.files[0];

if (!file) {
boomPhoto = null;
photoMessage.textContent = "No picture selected yet.";
return;
}

if (!file.type.startsWith("image/")) {

boomPhoto = null;
photoMessage.textContent = "Please choose an image file.";
boomPhotoInput.value = "";
return;

}

const reader = new FileReader();

reader.onload = function(event) {

const image = new Image();

image.onload = function() {

boomPhoto = image;

photoMessage.textContent = "Your Boom picture is ready! 💜";

};

image.onerror = function() {

boomPhoto = null;

photoMessage.textContent =
"Could not load this picture. Please try another.";

};

image.src = event.target.result;

};

reader.readAsDataURL(file);

});


// 11. DRAW IDENTITY CARD

function drawJellyCard() {

const width = jellyCardCanvas.width;
const height = jellyCardCanvas.height;

ctx.clearRect(0, 0, width, height);


// Background

const gradient = ctx.createLinearGradient(0, 0, width, height);

gradient.addColorStop(0, "#f3edff");
gradient.addColorStop(0.5, "#dfd0f5");
gradient.addColorStop(1, "#eee6ff");

ctx.fillStyle = gradient;
ctx.fillRect(0, 0, width, height);


// Decorative pattern

ctx.fillStyle = "rgba(118,81,165,0.09)";
ctx.font = "30px Arial";

for (let x = 40; x < width; x += 100) {
for (let y = 40; y < height; y += 100) {
ctx.fillText("✦", x, y);
}
}


// Borders

ctx.strokeStyle = "#7651a5";
ctx.lineWidth = 12;
ctx.strokeRect(12, 12, width - 24, height - 24);

ctx.strokeStyle = "#ffffff";
ctx.lineWidth = 3;
ctx.strokeRect(28, 28, width - 56, height - 56);


// Header

ctx.textAlign = "center";
ctx.fillStyle = "#493071";

ctx.font = "bold 65px Georgia";
ctx.fillText("JELLY REPUBLIC", 600, 105);

ctx.font = "bold 27px Arial";
ctx.fillText("OFFICIAL JELLY IDENTITY CARD", 600, 150);


// Portrait frame

ctx.fillStyle = "#ffffff";
ctx.fillRect(65, 205, 350, 420);

ctx.strokeStyle = "#7651a5";
ctx.lineWidth = 7;
ctx.strokeRect(65, 205, 350, 420);


// Uploaded photo

if (boomPhoto) {

const boxX = 78;
const boxY = 218;
const boxW = 324;
const boxH = 394;

const imageRatio = boomPhoto.width / boomPhoto.height;
const boxRatio = boxW / boxH;

let sx = 0;
let sy = 0;
let sw = boomPhoto.width;
let sh = boomPhoto.height;

if (imageRatio > boxRatio) {

sw = boomPhoto.height * boxRatio;
sx = (boomPhoto.width - sw) / 2;

} else {

sh = boomPhoto.width / boxRatio;
sy = (boomPhoto.height - sh) / 2;

}

ctx.drawImage(
boomPhoto,
sx, sy, sw, sh,
boxX, boxY, boxW, boxH
);

} else {

ctx.fillStyle = "#e5d8f7";
ctx.fillRect(78, 218, 324, 394);

ctx.fillStyle = "#593786";
ctx.textAlign = "center";
ctx.font = "bold 30px Arial";

ctx.fillText("BOOM PHOTO", 240, 390);

ctx.font = "24px Arial";
ctx.fillText("Your favourite", 240, 435);
ctx.fillText("Boom picture ♡", 240, 470);

}


// Personality details

const result = jellyResults[resultIndex];

ctx.textAlign = "left";
ctx.fillStyle = "#493071";

ctx.font = "bold 24px Arial";
ctx.fillText("JELLY NAME", 465, 245);

ctx.font = "bold 35px Georgia";
ctx.fillText(result.name, 465, 295, 650);


// Divider

ctx.beginPath();
ctx.moveTo(465, 325);
ctx.lineTo(1110, 325);
ctx.strokeStyle = "#9879bd";
ctx.lineWidth = 3;
ctx.stroke();


// Member number

ctx.font = "bold 24px Arial";
ctx.fillText("MEMBER ID", 465, 375);

ctx.font = "bold 36px Georgia";
ctx.fillText("JR-2026-00" + (resultIndex + 1), 465, 425);


// Occupation

ctx.font = "bold 24px Arial";
ctx.fillText("OCCUPATION", 465, 480);

ctx.font = "bold 30px Georgia";
ctx.fillText(result.occupation, 465, 525, 620);


// Loyalty

ctx.font = "bold 24px Arial";
ctx.fillText("LOYALTY STATUS", 465, 575);

ctx.font = "bold 29px Georgia";
ctx.fillText("Boom-biased Forever ♡", 465, 620, 620);


// Boom nameplate

ctx.fillStyle = "#593786";
ctx.fillRect(65, 650, 1045, 65);

ctx.fillStyle = "#ffffff";
ctx.textAlign = "center";

ctx.font = "bold 38px Georgia";
ctx.fillText("BOOM THARATORN — THAILAND", 585, 695);


// Fingerprint design

ctx.strokeStyle = "#7651a5";
ctx.lineWidth = 3;

for (let i = 0; i < 5; i++) {

ctx.beginPath();

ctx.ellipse(
1050,
480,
12 + i * 7,
18 + i * 9,
0,
0,
Math.PI * 2
);

ctx.stroke();

}


// Bottom details

ctx.fillStyle = "#493071";
ctx.textAlign = "left";

ctx.font = "bold 24px Arial";
ctx.fillText("VALIDITY: FOREVER ♡", 80, 765);

ctx.textAlign = "right";
ctx.font = "bold 22px Arial";

ctx.fillText("ISSUED BY: JELLY REPUBLIC", 1100, 765);

}


// 12. GENERATE BUTTON

generateCardButton.addEventListener("click", function() {

drawJellyCard();

jellyCardCanvas.style.display = "block";

downloadCardButton.style.display = "block";

generateCardButton.textContent =
"♡ REGENERATE MY ID CARD ♡";

});


// 13. DOWNLOAD BUTTON

downloadCardButton.addEventListener("click", function() {

const downloadLink = document.createElement("a");

downloadLink.download = "My-Jelly-Republic-ID.png";

downloadLink.href = jellyCardCanvas.toDataURL("image/png");

downloadLink.click();

});


// 14. SHOW PERSONALITY RESULT

function showResult() {

const highestScore = Math.max(...scores);

resultIndex = scores.indexOf(highestScore);

quizArea.style.display = "none";
resultArea.style.display = "block";


// Original personality result stays!

resultName.textContent = jellyResults[resultIndex].name;

resultDescription.textContent =
jellyResults[resultIndex].description;


// Reset ID card

boomPhoto = null;

boomPhotoInput.value = "";

photoMessage.textContent = "No picture selected yet.";

jellyCardCanvas.style.display = "none";

downloadCardButton.style.display = "none";

generateCardButton.textContent =
"♡ GENERATE MY IDENTITY CARD ♡";

}


// 15. PLAY AGAIN

restartButton.addEventListener("click", function() {

currentQuestion = 0;

scores = [0, 0, 0, 0, 0, 0, 0, 0];

selectedAnswer = null;

boomPhoto = null;

resultArea.style.display = "none";
introArea.style.display = "none";
quizArea.style.display = "block";

nextButton.disabled = true;

showQuestion();

});
