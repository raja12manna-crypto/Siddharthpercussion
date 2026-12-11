const form = document.querySelector('#enquiry');
const dateInput = form.elements.namedItem('Date');
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
dateInput.min = localDate.toISOString().slice(0, 10);

form.addEventListener('submit', event => {
  event.preventDefault();
  const message = ['Hi Sidhu, I would like to make an enquiry.'];
  for (const [label, raw] of new FormData(form)) {
    const value = raw.trim();
    if (value) message.push(label + ': ' + value);
  }
  const destination = new URL(form.action);
  destination.searchParams.set('text', message.join('\n'));
  window.location.assign(destination.href);
});

const music = document.querySelector('#ambience');
const toggle = document.querySelector('#music');
music.volume = 0.12;
function syncMusic() {
  toggle.textContent = music.paused ? 'Play instrumental' : 'Mute instrumental';
  toggle.setAttribute('aria-pressed', String(!music.paused));
}
async function startMusic() {
  try { await music.play(); } catch { syncMusic(); }
}
toggle.addEventListener('click', () => music.paused ? startMusic() : music.pause());
music.addEventListener('play', syncMusic);
music.addEventListener('pause', syncMusic);
document.querySelectorAll('video').forEach(video => {
  video.addEventListener('play', () => {
    music.pause();
    document.querySelectorAll('video').forEach(other => { if (other !== video) other.pause(); });
  });
});
window.addEventListener('blur', () => { if (document.activeElement?.tagName === 'IFRAME') music.pause(); });
startMusic();
