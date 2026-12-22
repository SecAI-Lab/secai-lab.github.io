// Reading seminar page: year tabs and expandable discussion notes.
document.addEventListener('DOMContentLoaded', function () {
  const tabs = document.querySelectorAll('.year-tab');
  const sections = document.querySelectorAll('.year-section');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const year = tab.dataset.year;
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      sections.forEach(s => s.classList.toggle('active', s.dataset.year === year));
    });
  });

  // One listener for every talk's toggle button.
  document.querySelector('.year-sections').addEventListener('click', function (e) {
    const button = e.target.closest('.toggle-button');
    if (!button || button.disabled) return; // dimmed arrow: talk has no notes yet
    const notes = button.parentElement.querySelector('.dotted-box');
    const open = notes.classList.toggle('active');
    button.classList.toggle('active', open);
    button.setAttribute('aria-expanded', open);
    button.title = open ? 'Hide discussion' : 'Show discussion';
  });
});
