// ---------------------------------------------------------
// CLICK RUSH - config
// Edit these to re-theme the game without touching the logic below.
// ---------------------------------------------------------
const CONFIG = {
  normalModeSeconds: 5,   // default length of "Normal" mode
  storageKey: "clickrush_best_cps"
};

// ---------------------------------------------------------
// State
// ---------------------------------------------------------
let mode = "normal";
let normalDuration = CONFIG.normalModeSeconds;
let clicks = 0;
let startTime = 0;
let timerId = null;
let running = false;

let soundOn = true;
let volume = 0.7;

// ---------------------------------------------------------
// Elements
// ---------------------------------------------------------
const screens = {
  menu: document.getElementById("menuScreen"),
  game: document.getElementById("gameScreen"),
  result: document.getElementById("resultScreen"),
};

const bestScoreEl = document.getElementById("bestScore");
const timeLeftEl = document.getElementById("timeLeft");
const clickCountEl = document.getElementById("clickCount");
const liveCpsEl = document.getElementById("liveCps");
const target = document.getElementById("target");
const clickSound = document.getElementById("clickSound");

const resultCpsEl = document.getElementById("resultCps");
const resultClicksEl = document.getElementById("resultClicks");
const resultTimeEl = document.getElementById("resultTime");
const newBestBadge = document.getElementById("newBestBadge");

const settingsPanel = document.getElementById("settingsPanel");
const settingsBtn = document.getElementById("settingsBtn");
const closeSettings = document.getElementById("closeSettings");
const soundToggle = document.getElementById("soundToggle");
const volumeSlider = document.getElementById("volumeSlider");
const durationInput = document.getElementById("durationInput");

// ---------------------------------------------------------
// Helpers
// ---------------------------------------------------------
function showScreen(name){
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

function getBest(){
  return parseFloat(localStorage.getItem(CONFIG.storageKey) || "0");
}
function setBest(v){
  localStorage.setItem(CONFIG.storageKey, v.toFixed(2));
}
function refreshBestLabel(){
  bestScoreEl.textContent = getBest().toFixed(2);
}

function playClick(){
  if(!soundOn) return;
  try{
    clickSound.currentTime = 0;
    clickSound.volume = volume;
    clickSound.play().catch(()=>{});
  }catch(e){ /* ignore playback errors */ }
}

// ---------------------------------------------------------
// Game flow
// ---------------------------------------------------------
document.querySelectorAll(".mode-card").forEach(btn=>{
  btn.addEventListener("click", () => startGame(btn.dataset.mode));
});

function startGame(selectedMode){
  mode = selectedMode;
  clicks = 0;
  running = true;
  startTime = performance.now();

  clickCountEl.textContent = "0";
  liveCpsEl.textContent = "0.00";

  if(mode === "normal"){
    timeLeftEl.textContent = normalDuration.toFixed(1);
  } else if(mode === "endless"){
    timeLeftEl.textContent = "∞";
  } else {
    timeLeftEl.textContent = "--";
  }

  showScreen("game");

  clearInterval(timerId);
  timerId = setInterval(tick, 50);
}

function tick(){
  if(!running) return;
  const elapsed = (performance.now() - startTime) / 1000;

  if(mode === "normal"){
    const remaining = Math.max(0, normalDuration - elapsed);
    timeLeftEl.textContent = remaining.toFixed(1);
    if(remaining <= 0){
      endGame(normalDuration);
      return;
    }
  }

  if(elapsed > 0){
    liveCpsEl.textContent = (clicks / elapsed).toFixed(2);
  }
}

target.addEventListener("click", () => {
  if(!running) return;
  clicks++;
  clickCountEl.textContent = clicks;
  playClick();
  target.classList.remove("pulse");
  void target.offsetWidth; // restart animation
  target.classList.add("pulse");
});

document.getElementById("quitBtn").addEventListener("click", () => {
  if(!running) return;
  const elapsed = (performance.now() - startTime) / 1000;
  endGame(elapsed);
});

function endGame(elapsedSeconds){
  running = false;
  clearInterval(timerId);

  const safeElapsed = Math.max(elapsedSeconds, 0.05);
  const cps = clicks / safeElapsed;

  if(mode === "practice"){
    resultCpsEl.textContent = cps.toFixed(2);
    resultClicksEl.textContent = clicks;
    resultTimeEl.textContent = safeElapsed.toFixed(1);
    newBestBadge.hidden = true;
    showScreen("result");
    return;
  }

  resultCpsEl.textContent = cps.toFixed(2);
  resultClicksEl.textContent = clicks;
  resultTimeEl.textContent = safeElapsed.toFixed(1);

  const best = getBest();
  if(cps > best){
    setBest(cps);
    newBestBadge.hidden = false;
  } else {
    newBestBadge.hidden = true;
  }
  refreshBestLabel();

  showScreen("result");
}

document.getElementById("retryBtn").addEventListener("click", () => startGame(mode));
document.getElementById("menuBtn").addEventListener("click", () => showScreen("menu"));

// ---------------------------------------------------------
// Settings
// ---------------------------------------------------------
settingsBtn.addEventListener("click", () => settingsPanel.classList.add("open"));
closeSettings.addEventListener("click", () => settingsPanel.classList.remove("open"));
settingsPanel.addEventListener("click", (e) => {
  if(e.target === settingsPanel) settingsPanel.classList.remove("open");
});

soundToggle.addEventListener("change", (e) => { soundOn = e.target.checked; });
volumeSlider.addEventListener("input", (e) => { volume = e.target.value / 100; });
durationInput.addEventListener("change", (e) => {
  const v = parseFloat(e.target.value);
  if(!isNaN(v) && v > 0) normalDuration = v;
});

// ---------------------------------------------------------
// Init
// ---------------------------------------------------------
refreshBestLabel();
showScreen("menu");
