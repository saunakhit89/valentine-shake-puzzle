const puzzle = document.getElementById("puzzle");
const message = document.getElementById("message");
const statusText = document.getElementById("status");

const size = 3;
let tiles = [];
let firstTile = null;
let shuffled = false;

const loveSteps = [
  "You make my world brighter every day 🌸",
  "Every moment with you is my favorite 💕",
  "You are my today and all my tomorrows ❤️",
  "Life feels perfect because you’re in it 💫",
  "Happy Valentine Week, my love 🌹"
];

function createPuzzle() {
  for (let i = 0; i < size * size; i++) {
    const tile = document.createElement("div");
    tile.className = "tile";
    tile.dataset.correct = i;

    tile.style.backgroundImage = "url('assets/photo.jpg')";
    tile.style.backgroundPosition =
      `${-(i % size) * 100}px ${-Math.floor(i / size) * 100}px`;

    tile.onclick = () => selectTile(tile);
    tiles.push(tile);
    puzzle.appendChild(tile);
  }
}

function shufflePuzzle() {
  puzzle.classList.add("shake");
  tiles.sort(() => Math.random() - 0.5);
  tiles.forEach(tile => puzzle.appendChild(tile));

  setTimeout(() => puzzle.classList.remove("shake"), 1200);

  shuffled = true;
  message.innerText = "Rearrange the puzzle to reveal our love ❤️";
}

function selectTile(tile) {
  if (!shuffled) return;

  if (!firstTile) {
    firstTile = tile;
    tile.classList.add("selected");
  } else {
    swapTiles(firstTile, tile);
    firstTile.classList.remove("selected");
    firstTile = null;
    showStepMessage();
    checkSolved();
  }
}

function swapTiles(a, b) {
  const aNext = a.nextSibling === b ? a : a.nextSibling;
  puzzle.insertBefore(b, a);
  puzzle.insertBefore(a, aNext);
}

function checkSolved() {
  const current = [...puzzle.children];
  const solved = current.every(
    (tile, index) => tile.dataset.correct == index
  );

  if (solved) {
    message.innerText = "💖 Puzzle Solved 💖";
    statusText.innerText =
      "You are the most special part of my life.\nHappy Valentine Week, my love ❤️";
    puzzle.classList.add("shake");
    setTimeout(() => puzzle.classList.remove("shake"), 1500);
  }
}

function showStepMessage() {
  const index = Math.min(loveSteps.length - 1, Math.floor(Math.random() * loveSteps.length));
  statusText.innerText = loveSteps[index];
}

/* 📱 PHONE SHAKE DETECTION */
let lastX, lastY, lastZ;
let shakeThreshold = 15;

window.addEventListener("devicemotion", (e) => {
  const { x, y, z } = e.accelerationIncludingGravity;
  if (!lastX) {
    lastX = x; lastY = y; lastZ = z;
    return;
  }

  const delta =
    Math.abs(x - lastX) +
    Math.abs(y - lastY) +
    Math.abs(z - lastZ);

  if (delta > shakeThreshold && !shuffled) {
    shufflePuzzle();
  }

  lastX = x; lastY = y; lastZ = z;
});

createPuzzle();

