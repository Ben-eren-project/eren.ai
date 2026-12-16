// The radio group remains fully usable on its own without JavaScript.
(() => {
  const panel = document.querySelector('.signal .console');
  const lines = [...panel.querySelectorAll('input[name="line"]')];
  const icon = panel.querySelector('.receiver');
  const next = document.createElement('button');
  next.type = 'button';
  next.className = icon.className;
  next.title = 'Next voicemail example';
  next.setAttribute('aria-label', next.title);
  next.append(icon.firstElementChild);
  icon.replaceWith(next);
  next.addEventListener('click', () => {
    const current = lines.findIndex(line => line.checked);
    lines[(current + 1) % lines.length].click();
  });
})();
