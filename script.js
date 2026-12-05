const screens = ["intro", "question", "gift", "letter"];
function showScreen(id) {
  screens.forEach(name => document.getElementById(name).classList.toggle("active", name === id));
}

const question = "I have a surprise for you, wanna see it?";
const questionText = document.getElementById("questionText");
let typingTimer;

function typeQuestion() {
  clearInterval(typingTimer);
  questionText.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    questionText.textContent += question.charAt(i);
    i++;
    if (i >= question.length) clearInterval(typingTimer);
  }, 65);
}

document.getElementById("startBtn").addEventListener("click", () => {
  showScreen("question");
  typeQuestion();
});

document.getElementById("yesBtn").addEventListener("click", () => {
  showScreen("gift");
});

let noCount = 0;
document.getElementById("noBtn").addEventListener("click", () => {
  const notes = ["Are you sure? 🥺", "Think again! ♡", "I made it just for you!", "Pretty please? ✨"];
  document.getElementById("littleNote").textContent = notes[noCount % notes.length];
  noCount++;
});

document.getElementById("openLetterBtn").addEventListener("click", () => {
  showScreen("letter");
});

document.getElementById("restartBtn").addEventListener("click", () => {
  document.getElementById("littleNote").textContent = "";
  showScreen("intro");
});
