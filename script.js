const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
  navigation.classList.toggle('open', open);
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

// Si el servicio de imagen del canal no responde, permanece visible la marca original.
document.querySelectorAll('.channel-profile').forEach((profile) => {
  const hideMissingProfile = () => { profile.hidden = true; };
  profile.addEventListener('error', hideMissingProfile);
  if (profile.complete && profile.naturalWidth === 0) hideMissingProfile();
});

// Si la portada del PDF no está disponible, probar otra edición y conservar el fondo local.
document.querySelectorAll('.pdf-cover').forEach((cover) => {
  const useFallback = () => {
    if (cover.dataset.alternative) {
      const alternative = cover.dataset.alternative;
      delete cover.dataset.alternative;
      cover.src = alternative;
    } else {
      cover.hidden = true;
    }
  };
  const checkCover = () => {
    if (cover.naturalWidth <= 1 || cover.naturalHeight <= 1) useFallback();
  };
  cover.addEventListener('error', useFallback);
  cover.addEventListener('load', checkCover);
  if (cover.complete && cover.currentSrc) checkCover();
});

const player = document.querySelector('.music-player');
const playerFrame = document.querySelector('.player-frame');
const playingTitle = document.querySelector('#playing-title');
const trackButtons = document.querySelectorAll('.music-list button');

trackButtons.forEach((button) => {
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => {
    trackButtons.forEach((track) => track.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
    playingTitle.textContent = button.dataset.title;
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1&rel=0`;
    iframe.title = `Reproductor: ${button.dataset.title}`;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    playerFrame.replaceChildren(iframe);
    player.hidden = false;
    player.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  });
});

document.querySelector('.close-player').addEventListener('click', () => {
  const selected = document.querySelector('.music-list button[aria-pressed="true"]');
  playerFrame.replaceChildren();
  player.hidden = true;
  trackButtons.forEach((track) => track.setAttribute('aria-pressed', 'false'));
  if (selected) selected.focus();
});

document.querySelector('#year').textContent = new Date().getFullYear();
