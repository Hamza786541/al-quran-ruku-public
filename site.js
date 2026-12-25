const menu = document.querySelector('#menu');
const nav = document.querySelector('#links');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width: 801px)').addEventListener('change', () => toggleMenu(false));
const shots = [
  ['Two-page reading', 'recite1366x730', 'Two pages in Recite mode on Windows'],
  ['Windows player', 'listen1366x730', 'Windows playback controls beside the two-page reader'],
  ['Android player', 'listen390x844', 'Ayah highlighting and playback on Android'],
  ['Single-page reading', 'recite390x844', 'Android Recite mode without audio controls'],
  ['Ruku selection', 'dialog', 'Rukus listed by their opening words'],
  ['Dark mode', 'darkzoom', 'A closer look at the page in dark mode']
];
const choices = document.querySelector('#screens');
const sample = document.querySelector('#sample');
const preview = document.querySelector('#preview');
const zoom = document.querySelector('#zoom');
const large = document.querySelector('#large');
shots.forEach(([label, asset, description], index) => {
  const button = document.createElement('button');
  button.textContent = label;
  button.setAttribute('aria-pressed', String(index === 0));
  button.addEventListener('click', () => {
    for (const choice of choices.children) {
      choice.setAttribute('aria-pressed', String(choice === button));
    }
    sample.alt = description;
    sample.src = 'assets/' + asset + '.png';
    preview.setAttribute('aria-label', 'Enlarge ' + description);
  });
  choices.append(button);
});
preview.addEventListener('click', () => {
  large.src = sample.src;
  large.alt = sample.alt;
  zoom.showModal();
});
document.querySelector('#close').addEventListener('click', () => zoom.close());
zoom.addEventListener('click', event => {
  if (event.target === zoom) zoom.close();
});
