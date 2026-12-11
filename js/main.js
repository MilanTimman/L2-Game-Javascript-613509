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

  sessionStorage.setItem('actiefScherm', schermId);
}

window.addEventListener('load', () => {
  const opgeslagenScherm = sessionStorage.getItem('actiefScherm');

  if (opgeslagenScherm) {
    toonScherm(opgeslagenScherm);
  }
});

startBtn.addEventListener('click', () => {
  toonScherm('loading-scherm');
  startLaden();
});

function startLaden() {
  let progress = 0;

  let interval = setInterval(() => {
    progress++;

    document.getElementById('bar').style.width = progress + '%';
    document.getElementById('percent').innerText = progress + '%';

    if (progress >= 100) {
      clearInterval(interval);

      setTimeout(() => {
        toonScherm('game-scherm');
      }, 1000);
    }
  }, 50);
}
