document.addEventListener('DOMContentLoaded', () => {
  // Theme toggle
  const themeBtn = document.querySelector('.theme-toggle');
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
  });

  // Music control
  const music = document.getElementById('bg-music');
  // Optional: auto pause after 5 minutes
  setTimeout(() => music.pause(), 300000);
});
