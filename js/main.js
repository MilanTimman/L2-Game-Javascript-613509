  const audio = document.getElementById('bg-muziek');

  audio.play().catch(() => {
    document.addEventListener('click', () => {
      audio.play();
    }, { once: true });
  });