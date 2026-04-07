import { WORD_BANK } from './words.js';

const scoreEl = document.getElementById('score');
const streakEl = document.getElementById('streak');
const levelEl = document.getElementById('level');
const wordCountEl = document.getElementById('word-count');
const promptEl = document.getElementById('prompt');
const feedbackEl = document.getElementById('feedback');
const answerEl = document.getElementById('answer');

const hearBtn = document.getElementById('hear-btn');
const hintBtn = document.getElementById('hint-btn');
const checkBtn = document.getElementById('check-btn');
const nextBtn = document.getElementById('next-btn');

const words = [...new Set(WORD_BANK.map((w) => w.toLowerCase()))].filter((w) => /^[a-z]{3,10}$/.test(w));
wordCountEl.textContent = String(words.length);

let current = '';
let score = 0;
let streak = 0;

function pickWord() {
  const index = Math.floor(Math.random() * words.length);
  current = words[index];
  answerEl.value = '';
  feedbackEl.textContent = '';
  feedbackEl.className = '';
  promptEl.textContent = 'Listen carefully and spell the word!';
  setLevel();
}

function setLevel() {
  if (current.length <= 4) levelEl.textContent = 'Easy';
  else if (current.length <= 7) levelEl.textContent = 'Medium';
  else levelEl.textContent = 'Hard';
}

function speak(word = current) {
  if (!word) return;
  const utter = new SpeechSynthesisUtterance(word);
  utter.rate = 0.85;
  utter.pitch = 1.15;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

function checkWord() {
  const guess = answerEl.value.trim().toLowerCase();
  if (!guess) return;

  if (guess === current) {
    score += 10 + streak;
    streak += 1;
    feedbackEl.textContent = `Great job! ✅ It is "${current}".`;
    feedbackEl.className = 'good';
  } else {
    streak = 0;
    feedbackEl.textContent = `Almost! ❌ Correct spelling: "${current}".`;
    feedbackEl.className = 'bad';
  }

  scoreEl.textContent = String(score);
  streakEl.textContent = String(streak);
}

hearBtn.addEventListener('click', () => {
  if (!current) pickWord();
  speak();
});

hintBtn.addEventListener('click', () => {
  if (!current) pickWord();
  const stars = '*'.repeat(Math.max(0, current.length - 1));
  promptEl.textContent = `Hint: ${current[0]}${stars}`;
});

checkBtn.addEventListener('click', checkWord);

answerEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') checkWord();
});

nextBtn.addEventListener('click', () => {
  pickWord();
  speak();
});

pickWord();
