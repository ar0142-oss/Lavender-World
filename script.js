function createStars() {
  const container = document.getElementById('stars-container');
  if(!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 110; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    star.style.width = size + 'px'; star.style.height = size + 'px';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.background = 'white';
    star.style.animationDuration = (Math.random() * 3 + 2) + 's';
    star.style.boxShadow = `0 0 ${size * 2}px white`;
    container.appendChild(star);
  }
}

function setupButton() {
  const btn = document.getElementById('explore-btn');
  if(!btn) return;
  btn.onclick = () => {
    window.location.href = 'rooms.html';
  };
}

createStars();
setupButton();