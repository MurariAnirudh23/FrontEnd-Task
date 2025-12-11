// Load saved progress OR start new
let lessons = JSON.parse(localStorage.getItem("lessons")) || [null, null, null, null, null];
let confirmed = false;

// Save to localStorage
function saveProgress() {
  localStorage.setItem("lessons", JSON.stringify(lessons));
}

// Mark Yes / No
function markCompleted(index, completed, btn) {
  lessons[index] = completed;
  saveProgress();

  const parent = btn.parentElement;
  parent.querySelectorAll("button").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");

  updateProgress();
}

// Update progress bar
function updateProgress() {
  const completedCount = lessons.filter(v => v === true).length;
  const percent = Math.round((completedCount / lessons.length) * 100);

  const bar = document.getElementById("progress");
  const text = document.getElementById("progressText");

  if (bar) {
    bar.style.width = percent + "%";
    bar.textContent = percent + "%";
  }

  if (text) {
    text.textContent = `${completedCount} of ${lessons.length} lessons completed`;
  }
}

// Restore button states on load
function loadLessonButtons() {
  const cards = document.querySelectorAll(".lesson-card");

  cards.forEach((card, index) => {
    const yes = card.querySelector(".yes");
    const no = card.querySelector(".no");

    yes.classList.remove("selected");
    no.classList.remove("selected");

    if (lessons[index] === true) yes.classList.add("selected");
    if (lessons[index] === false) no.classList.add("selected");
  });
}

// Confirm submit
function confirmSubmit() {
  const btn = document.getElementById("submitBtn");

  if (!confirmed) {
    btn.textContent = "✔ Confirmed";
    btn.classList.add("confirmed");
    confirmed = true;
  } else {
    const note = document.getElementById("notification");
    note.style.display = "block";
    setTimeout(() => (note.style.display = "none"), 3000);
  }
}

// Reset all
function resetProgress() {
  lessons = [null, null, null, null, null];
  saveProgress();

  document.querySelectorAll(".buttons button").forEach(b => b.classList.remove("selected"));

  const btn = document.getElementById("submitBtn");
  if (btn) {
    btn.textContent = "Submit Progress";
    btn.classList.remove("confirmed");
  }

  confirmed = false;
  updateProgress();
}

// Auto-load on page open
window.onload = () => {
  loadLessonButtons();
  updateProgress();
};