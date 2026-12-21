// Publications page: search box, category filter, and expandable abstracts on
// the featured cards.

// Which list section each filter button shows. The featured section is only
// shown for "all".
const FILTER_SECTIONS = {
  international: 'international-section',
  domestic: 'domestic-section',
  workshop: 'workshops-section'
};

document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('search-input');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const publications = document.querySelectorAll('.featured-publication, .publication-entry');
  const sections = document.querySelectorAll('.highlighted-section, .year-section');

  let currentFilter = 'all';

  filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      filterButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentFilter = this.dataset.filter;
      filterPublications();
    });
  });

  searchInput.addEventListener('input', filterPublications);

  function filterPublications() {
    const searchTerm = searchInput.value.toLowerCase();
    let visibleCount = 0;

    sections.forEach(section => {
      const shouldShow = currentFilter === 'all' || FILTER_SECTIONS[currentFilter] === section.id;
      section.style.display = shouldShow ? 'block' : 'none';
    });

    publications.forEach(pub => {
      const title = pub.querySelector('.publication-title, .entry-title').textContent.toLowerCase();
      const authors = pub.querySelector('.publication-authors, .entry-authors').textContent.toLowerCase();
      const venue = pub.querySelector('.publication-venue, .entry-venue').textContent.toLowerCase();

      const matchesSearch = title.includes(searchTerm) ||
                            authors.includes(searchTerm) ||
                            venue.includes(searchTerm);
      const matchesFilter = currentFilter === 'all' || pub.dataset.type.includes(currentFilter);

      if (matchesSearch && matchesFilter) {
        pub.style.display = 'block';
        visibleCount++;
      } else {
        pub.style.display = 'none';
      }
    });

    if (visibleCount === 0 && searchTerm) {
      showNoResults();
    } else {
      hideNoResults();
    }
  }

  function showNoResults() {
    let noResultsMsg = document.getElementById('no-results');
    if (!noResultsMsg) {
      noResultsMsg = document.createElement('div');
      noResultsMsg.id = 'no-results';
      noResultsMsg.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: #7f8c8d; font-family: 'Georgia', serif;">
          <h3>No publications found</h3>
          <p>Please adjust your search terms or filter selection</p>
        </div>
      `;
      document.getElementById('publications-content').appendChild(noResultsMsg);
    }
    noResultsMsg.style.display = 'block';
  }

  function hideNoResults() {
    const noResultsMsg = document.getElementById('no-results');
    if (noResultsMsg) {
      noResultsMsg.style.display = 'none';
    }
  }

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  filterPublications();

  // Fit each featured abstract to the space left in its card.
  document.querySelectorAll('.featured-publication .description-preview').forEach(calculateLineClamp);

  let resizeTimeout;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      document.querySelectorAll('.featured-publication .description-preview').forEach(calculateLineClamp);
    }, 250);
  });
});

// Expand or collapse a featured abstract (called from the card's onclick).
function toggleDescription(element) {
  const container = element.closest('.featured-publication');
  const abstractContainer = element.closest('.abstract-container');

  if (element.classList.contains('description-preview')) {
    element.classList.remove('description-preview');
    element.classList.add('description-full');
    container.classList.add('expanded');
    if (abstractContainer) {
      abstractContainer.style.height = 'auto';
    }
  } else {
    element.classList.remove('description-full');
    element.classList.add('description-preview');
    container.classList.remove('expanded');
    calculateLineClamp(element);
  }
}

// Clamp a featured abstract to as many lines as fit in its fixed-height card.
function calculateLineClamp(desc) {
  const abstractContainer = desc.closest('.abstract-container');
  if (!abstractContainer) return;

  const container = desc.closest('.featured-publication');

  if (window.matchMedia('(max-width: 768px)').matches) {
    // On mobile the card grows with its content; show a fixed 3 lines.
    abstractContainer.style.height = 'auto';
    desc.style.webkitLineClamp = '3';
    return;
  }

  const containerHeight = 500; // .featured-publication height
  const headerHeight = container.querySelector('.publication-header').offsetHeight;
  const reservedBottomSpace = 56; // bottom padding for button area
  const topPadding = 24; // 1.5rem top padding
  const containerMargin = 5; // margin for abstract container

  const availableSpace = containerHeight - headerHeight - reservedBottomSpace - topPadding - containerMargin;
  abstractContainer.style.height = availableSpace + 'px';

  const lineHeight = parseFloat(window.getComputedStyle(desc).lineHeight);
  const maxLines = Math.floor(availableSpace / lineHeight);
  desc.style.webkitLineClamp = Math.max(3, maxLines); // Minimum 3 lines
}
