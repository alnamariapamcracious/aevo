let focusStreak = localStorage.getItem("focusStreak")
? parseInt(localStorage.getItem("focusStreak"))
  : 0;
  let timeLeft = 1500;
let timerInterval;
let focusStreak = 0;

// --------------------
// LOAD SAVED TASKS
// --------------------
window.onload = function () {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => renderTask(task));
};

// --------------------
// FOCUS TIMER
// --------------------
let lastEncouragementTime =0;
function startFocus() {

    // Prevent multiple timers running
    if (timerInterval) return;

    const pet = document.getElementById("pet");

    if (currentMode === "study") pet.textContent = "📖";
    if (currentMode === "calm") pet.textContent = "🌿";
    if (currentMode === "life") pet.textContent = "🚀";

    timeLeft = 1500; // reset properly
setTimeout(companionTalk,2000);
    timerInterval = setInterval(() => {
 timeLeft--;

  // Every 5 minutes encouragement
  if (timeLeft % 300 === 0 && timeLeft !== 1500) {
    sessionCompanionTalk();
  }

  // 2 minute warning
  if (timeLeft === 120){
    document.getElementById('companionMessage').textContent = "2 minutes left. Finish strong.";
  }

  // 1 minute warning
  if (timeleft === 60) {
    document.getElementById('companionMessage').textContent = "1 minute left. Wrap it up gently.";
  }

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        document.getElementById("timer").textContent =
            minutes + ":" + (seconds < 10 ? "0" + seconds : seconds);

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null; // VERY IMPORTANT
            alert("Focus session complete!");
            focusStreak++;
            localStorage.setItem("focusStreak", focusStreak);
            updatePetMood();
            saveSession(currentMode,1500);
        }

    }, 1000);
}
// --------------------
// TASK SYSTEM
// --------------------
function addTask() {
    const input = document.getElementById("taskInput");

    if (input.value.trim() === "") return;

    const task = input.value;

    renderTask(task);

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
}

function renderTask(task) {
    const li = document.createElement("li");
    li.textContent = task;
    document.getElementById("taskList").appendChild(li);
}

// --------------------
// PET MOOD SYSTEM
// --------------------
function updatePetMood() {
    const pet = document.getElementById("pet");

    if (focusStreak >= 3) {
        pet.textContent = "🔥";
    } else if (focusStreak >= 1) {
        pet.textContent = "😊";
    } else {
        pet.textContent = "😴";
    }
}
// --------------------
// MODE SYSTEM
// --------------------

let currentMode = "study";

function changeMode() {
    const select = document.getElementById("modeSelect");
    currentMode = select.value;

    updateCompanionMessage();
}

function updateCompanionMessage() {
    const message = document.getElementById("companionMessage");

    if (currentMode === "study") {
        message.textContent = "Let's focus and achieve something great today.";
    }

    if (currentMode === "calm") {
        message.textContent = "Take it slow. Breathe. One step at a time.";
    }

    if (currentMode === "life") {
        message.textContent = "Small actions build big progress.";
    }
}
// --------------------
// RANDOM COMPANION TALK
// --------------------
const sessionTalk = {
  study: [
    "Stay sharp.",
    "Keep going. Momentum matters.",
    "Deep focus looks good on you."
  ],
  calm: [
    "Slow and steady.",
    "Gentle effort is enough.",
    "Just this moment."
  ],
  life: [
    "One small win at a time.",
    "You're building something real.",
    "Consistency > intensity."
  ]
};
function sessionCompanionTalk() {
  if (!running) return;

  const messages = sessionTalk[currentMode];
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  document.getElementById('companionMessage').textContent = randomMessage;
}
function saveSession(mode, duration) {
  const sessions = JSON.parse(localStorage.getItem("sessions")) || [];

  const newSession = {
    mode: mode,
    duration: duration,
    date: new Date().toLocaleString()
  };

  sessions.push(newSession);
  localStorage.setItem("sessions", JSON.stringify(sessions));
}
    