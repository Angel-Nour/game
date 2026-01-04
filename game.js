let gameFinished = false;
const board = document.getElementById('gameBoard');
const name = localStorage.getItem('name');
const avatar = localStorage.getItem('avatar');
const difficulty = localStorage.getItem('difficulty');

if (!difficulty) {
  window.location.href = 'index.html';
}

let stats = JSON.parse(localStorage.getItem('stats')) || {
  wins: 0,
  losses: 0,
  bestTime: null
};

document.getElementById('playerName').textContent = name;
document.getElementById('playerAvatar').src = avatar;

let size = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8;
let timeLimit = difficulty === 'easy' ? 120 : difficulty === 'medium' ? 90 : 90;

board.style.gridTemplateColumns = `repeat(${size}, 80px)`;

let images = [];
for (let i = 1; i <= (size*size)/2; i++) {
  images.push(`images/card${i}.jpg`, `images/card${i}.jpg`);
}

images.sort(() => Math.random() - 0.5);

let opened = [];
let matched = 0;

images.forEach(src => {
  const card = document.createElement('div');
  card.className = 'card';

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front"></div>
      <div class="card-back">
        <img src="${src}">
      </div>
    </div>
  `;

  board.append(card);

  card.onclick = () => {
    if (card.classList.contains('open') || opened.length === 2) return;

    card.classList.add('open');
    opened.push(card);

    if (opened.length === 2) {
      setTimeout(checkMatch, 800);
    }
  };
});


function checkMatch() {
  const [a, b] = opened;

  const imgA = a.querySelector('.card-back img').src;
  const imgB = b.querySelector('.card-back img').src;

  if (imgA === imgB) {
    a.classList.add('matched');
    b.classList.add('matched');
    matched += 2;
  } else {
    a.classList.remove('open');
    b.classList.remove('open');
  }

  opened = [];

  if (matched === images.length && images.length > 0) {
  endGame(true);
}
}


let time = timeLimit;
document.getElementById('time').textContent = time;

const timer = setInterval(() => {
  time--;
  document.getElementById('time').textContent = time;
  if (time === 0) endGame(false);
}, 1000);

function endGame(win) {
  if (gameFinished) return;
  gameFinished = true;

  clearInterval(timer);
  document.body.style.overflow = 'hidden';

  if (win) {
    stats.wins++;
    const spent = timeLimit - time;
    if (!stats.bestTime || spent < stats.bestTime) {
      stats.bestTime = spent;
    }
  } else {
    stats.losses++;
  }

  localStorage.setItem('stats', JSON.stringify(stats));

  const modal = document.getElementById('modal');
  modal.classList.remove('hidden');

  document.getElementById('resultTitle').textContent =
    win ? '🎉 Победа!' : '💀 Поражение';

  document.getElementById('resultText').innerHTML = `
    ⏱ Время: ${timeLimit - time} сек<br>
    🏆 Побед: ${stats.wins}<br>
    ❌ Поражений: ${stats.losses}<br>
    ⭐ Лучшее время: ${stats.bestTime ?? '-'} сек
  `;
}




function restart() {
  location.reload();
  document.body.style.overflow = '';
}

function goMenu() {
  location.href = 'index.html';
  document.body.style.overflow = '';
}
