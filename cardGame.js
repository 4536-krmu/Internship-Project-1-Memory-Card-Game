const symbols = ['🍎', '🚗', '🐶', '⚽', '🎵', '🦄', '🌟', '🍕'];
let cardValues = [...symbols, ...symbols]; // duplicate for pairs

const grid = document.getElementById('card-grid');
const moveCountEl = document.getElementById('move-count');
const timerEl = document.getElementById('timer');
const messageEl = document.getElementById('message');
const newGameBtn = document.getElementById('new-game');

let flippedCards = [];
let matchedCards = 0;
let moves = 0;
let timer;
let timeElapsed = 0;

function shuffle(array) {
  return array.sort(() => 0.5 - Math.random());
}

function startTimer() {
  clearInterval(timer);
  timeElapsed = 0;
  timer = setInterval(() => {
    timeElapsed++;
    timerEl.textContent = `${timeElapsed}s`;
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
}

function createCard(symbol) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.dataset.symbol = symbol;

  card.innerHTML = `
    <div class="front">${symbol}</div>
    <div class="back"></div>
  `;

  card.addEventListener('click', () => handleCardClick(card));

  return card;
}

function handleCardClick(card) {
  if (flippedCards.length === 2 || card.classList.contains('flipped')) return;

  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    moveCountEl.textContent = moves;
    checkMatch();
  }
}

function checkMatch() {
  const [first, second] = flippedCards;
  if (first.dataset.symbol === second.dataset.symbol) {
    matchedCards += 2;
    flippedCards = [];
    if (matchedCards === cardValues.length) {
      stopTimer();
      messageEl.textContent = `🎉 Congratulations! Completed in ${moves} moves and ${timeElapsed}s.`;
    }
  } else {
    setTimeout(() => {
      first.classList.remove('flipped');
      second.classList.remove('flipped');
      flippedCards = [];
    }, 1000);
  }
}

function setupGame() {
  grid.innerHTML = '';
  messageEl.textContent = '';
  cardValues = shuffle([...symbols, ...symbols]);
  matchedCards = 0;
  moves = 0;
  moveCountEl.textContent = '0';
  timerEl.textContent = '0s';
  startTimer();

  cardValues.forEach(symbol => {
    const card = createCard(symbol);
    grid.appendChild(card);
  });
}

newGameBtn.addEventListener('click', setupGame);

// Initialize
setupGame();
