// Open-now status and today's row, in shop time (IST). Mon-Sat 10:00-21:00, Sunday closed.
(() => {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const day = now.getDay();
  const h = now.getHours() + now.getMinutes() / 60;

  const status = document.querySelector('[data-status]');
  if (status) {
    let text;
    if (day === 0) text = 'Closed today, open Monday at 10 am';
    else if (h < 10) text = 'Opens today at 10 am';
    else if (h < 21) text = 'Open now, until 9 pm';
    else text = day === 6 ? 'Closed now, open Monday at 10 am' : 'Closed now, opens 10 am tomorrow';
    status.textContent = text;
  }

  const row = document.querySelector(`.week [data-day="${day}"]`);
  if (row) {
    row.setAttribute('aria-current', 'date');
    const tag = document.createElement('span');
    tag.className = 'today';
    tag.textContent = 'Today';
    row.append(tag);
  }

  // The banner tucks away while scrolling down and returns on the way up.
  const head = document.querySelector('.site-head');
  let last = window.scrollY, ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      head.classList.toggle('is-tucked', y > 120 && y > last);
      last = y;
      ticking = false;
    });
  }, { passive: true });
})();
