// Publications page: search box, category filter, and expandable abstracts on
// the featured cards.
document.addEventListener('DOMContentLoaded', function () {
  // The list section each filter button shows. "all" shows every section,
  // including the featured cards.
  const FILTER_SECTIONS = {
    international: 'international-section',
    domestic: 'domestic-section',
    workshop: 'workshops-section'
  };

  const searchInput = document.getElementById('search-input');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const publications = document.querySelectorAll('.featured-publication, .publication-entry');
  const sections = document.querySelectorAll('.highlighted-section, .year-section');
  const noResults = document.getElementById('no-results');

  let currentFilter = 'all';

  // Search and filter
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      filterButtons.forEach(function (b) {
        b.classList.toggle('active', b === button);
        b.setAttribute('aria-pressed', b === button);
      });
      currentFilter = button.dataset.filter;
      filterPublications();
    });
  });
  searchInput.addEventListener('input', filterPublications);
  filterPublications();

  function filterPublications() {
    const term = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    sections.forEach(function (section) {
      section.hidden = !(currentFilter === 'all' || FILTER_SECTIONS[currentFilter] === section.id);
    });

    publications.forEach(function (pub) {
      const text = ['.publication-title, .entry-title', '.publication-authors, .entry-authors', '.publication-venue, .entry-venue']
        .map(selector => pub.querySelector(selector).textContent.toLowerCase());
      const matchesSearch = text.some(t => t.includes(term));
      const matchesFilter = currentFilter === 'all' || pub.dataset.type === currentFilter;
      pub.hidden = !(matchesSearch && matchesFilter);
      if (!pub.hidden) visibleCount++;
    });

    noResults.hidden = !(visibleCount === 0 && term);
  }

  // Featured abstracts: the first lines are shown; "Read more" expands the rest.
  document.querySelectorAll('.abstract-toggle').forEach(function (toggle) {
    const abstract = document.getElementById(toggle.getAttribute('aria-controls'));
    const label = toggle.querySelector('span');

    // Hide the toggle when the whole abstract already fits.
    const fits = () => abstract.scrollHeight <= abstract.clientHeight + 1;
    function updateFit() {
      if (abstract.classList.contains('expanded')) return;
      abstract.classList.toggle('fits', fits());
      toggle.hidden = fits();
    }
    updateFit();
    window.addEventListener('resize', updateFit);

    // Once expanded, drop the height limit so resizing never cuts the text.
    abstract.addEventListener('transitionend', function (e) {
      if (e.propertyName === 'max-height' && abstract.classList.contains('expanded')) abstract.style.maxHeight = 'none';
    });

    toggle.addEventListener('click', function () {
      const expand = !abstract.classList.contains('expanded');
      // Animate between the clamped height and the full height.
      abstract.style.maxHeight = abstract.scrollHeight + 'px';
      if (!expand) {
        abstract.getBoundingClientRect(); // apply the start height before collapsing
        abstract.style.maxHeight = '';
      }
      abstract.classList.toggle('expanded', expand);
      toggle.setAttribute('aria-expanded', expand);
      label.textContent = expand ? 'Show less' : 'Read more';
    });
  });
});
