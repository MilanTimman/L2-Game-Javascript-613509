const audio = document.getElementById('bg-muziek');
const startBtn = document.getElementById('start-btn');

audio.play().catch(() => {
  document.addEventListener('click', () => {
    audio.play();
  }, { once: true });
});

function toonScherm(schermId) {
  document.querySelectorAll('.scherm').forEach(scherm => {
    scherm.classList.remove('actief');
  });
  document.getElementById(schermId).classList.add('actief');
}

startBtn.addEventListener('click', () => {
  toonScherm('loading-scherm');
  startLaden();
});

function startLaden() {
  let progress = 0;
  let interval = setInterval(() => {
    if (progress < 100) {
      progress += Math.random() * 40;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        setTimeout(() => {
          toonScherm('game-scherm');
        }, 1000);
      }
      document.getElementById('bar').style.width = progress + '%';
      document.getElementById('percent').innerText = Math.floor(progress) + '%';
    }
  }, 1500);
}