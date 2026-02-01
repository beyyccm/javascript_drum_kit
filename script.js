
function playSound(key) {
  const audio = document.querySelector(`audio[data-sound="${key}"]`);
  const btn = document.querySelector(`.key[data-key="${key}"]`);
  if (!audio || !btn) return;

  // Restart sound for rapid hits
  audio.currentTime = 0;
  audio.play();

  // Visual animation
  btn.classList.add("playing");
  setTimeout(() => btn.classList.remove("playing"), 120);
}

// Click listeners
document.querySelectorAll(".key").forEach(btn => {
  btn.addEventListener("click", () => playSound(btn.dataset.key));
});

// Keyboard listeners
window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  const allowed = ["a","s","d","f","g","h","j","k","l"];
  if (allowed.includes(key)) playSound(key);
});
