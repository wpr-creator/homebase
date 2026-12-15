/* Stable school deployments select today's date and the current Grade 10 week.
   Do not replace these with individual weekly presentation URLs. */
(() => {
  const slides = 'https://script.google.com/a/macros/ofarrellschool.org/s/AKfycbwhg1P29K4xrwUvu7jn865F0V6jrGiGJu_sbNIXdyJEGV4ekasYqj5AlNXG8yoGZi6MCw/exec';
  const resources = {
    bell: {title: 'Today’s bell schedule', url: 'https://script.google.com/a/macros/ofarrellschool.org/s/AKfycbwrD0YC8PxGKESzysXN-bWcRtBLPbTclopBxR86ytWETwpiGOdqSvmv3wEcbI-sL4Zwcw/exec?page=bell'},
    tuesday: {title: 'Tuesday · This week’s slides', url: slides + '?day=tuesday&grade=10&view=display'},
    thursday: {title: 'Thursday · This week’s slides', url: slides + '?day=thursday&grade=10&view=display'}
  };
  const dialog = document.getElementById('school-viewer');
  const frame = document.getElementById('school-resource-frame');
  const expand = document.getElementById('school-viewer-expand');
  const updateDate = () => {
    document.getElementById('school-today').textContent = new Intl.DateTimeFormat('en-US', {timeZone:'America/Los_Angeles',weekday:'short',month:'short',day:'numeric'}).format(new Date());
  };
  updateDate();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateDate(); });
  document.querySelectorAll('[data-school-resource]').forEach(button => {
    button.addEventListener('click', () => {
      const resource = resources[button.dataset.schoolResource];
      document.getElementById('school-viewer-title').textContent = resource.title;
      document.getElementById('school-viewer-direct').href = resource.url;
      frame.title = resource.title;
      frame.src = resource.url;
      dialog.showModal();
      document.body.classList.add('school-viewer-open');
    });
  });
  expand.addEventListener('click', () => {
    const expanded = dialog.classList.toggle('is-expanded');
    expand.setAttribute('aria-pressed', String(expanded));
    expand.textContent = expanded ? 'Restore' : 'Expand';
  });
  document.getElementById('school-viewer-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    frame.removeAttribute('src');
    dialog.classList.remove('is-expanded');
    expand.setAttribute('aria-pressed','false');
    expand.textContent = 'Expand';
    document.body.classList.remove('school-viewer-open');
  });
})();
