/* Display the school date locally; official resources open at top level so
   Google authentication is never embedded in a third-party frame. */
(() => {
  const updateDate = () => {
    document.getElementById('school-today').textContent = new Intl.DateTimeFormat('en-US', {timeZone:'America/Los_Angeles',weekday:'short',month:'short',day:'numeric'}).format(new Date());
  };
  updateDate();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateDate(); });
})();
