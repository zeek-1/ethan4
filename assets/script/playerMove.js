const player = document.getElementById('player');
function PlayerMovement(e){ player.style.left = `${e.clientX}px`; }
window.addEventListener('mousemove', PlayerMovement)