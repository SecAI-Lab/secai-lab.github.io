// Reading seminar page: year tabs and expandable discussion notes.

function toggleDiscussion(button) {
  const discussionBox = button.parentElement.querySelector('.dotted-box');
  const isActive = discussionBox.classList.toggle('active');
  button.classList.toggle('active', isActive);
}

function selectYear(year) {
  document.querySelectorAll('.year-tab').forEach(function(tab) {
    tab.classList.toggle('active', tab.dataset.year === year);
  });
  document.querySelectorAll('.year-section').forEach(function(section) {
    section.classList.toggle('active', section.dataset.year === year);
  });
}
