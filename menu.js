const avatars = document.querySelectorAll('.avatar');
let selectedAvatar = avatars[0].src;

avatars.forEach(a => {
  a.onclick = () => {
    avatars.forEach(x => x.classList.remove('selected'));
    a.classList.add('selected');
    selectedAvatar = a.src;
  }
});

document.getElementById('startGame').onclick = () => {
  let name = document.getElementById('playerName').value.trim();
  if (name === '') name = 'User';

  const difficulty = document.getElementById('difficulty').value;

  localStorage.setItem('name', name);
  localStorage.setItem('avatar', selectedAvatar);
  localStorage.setItem('difficulty', difficulty);

  window.location.href = 'game.html';
};
