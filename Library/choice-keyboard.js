// A pointer click on an already tab-focused input can retain :focus-visible.
document.addEventListener('keydown', event => {
  if (event.key === 'Tab') document.documentElement.setAttribute('data-choice-keyboard', '');
}, true);
document.addEventListener('pointerdown', () => {
  document.documentElement.removeAttribute('data-choice-keyboard');
}, true);
