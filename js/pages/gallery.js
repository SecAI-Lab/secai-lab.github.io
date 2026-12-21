// Gallery page: Lightbox options and client-side pagination of the albums.
(function () {
  const ITEMS_PER_PAGE = 9;
  const PAGES_PER_RANGE = 5; // page numbers shown at once: 1 2 3 4 5 ...

  // Lightbox builds its DOM after the page loads.
  window.addEventListener('load', function () {
    lightbox.option({
      albumLabel: '%1 / %2',
      wrapAround: true,
      fadeDuration: 300,
      imageFadeDuration: 300,
      resizeDuration: 300,
      positionFromTop: 60
    });

    // Use the same arrows as the home page carousel.
    ['prev', 'next'].forEach(function (dir) {
      const link = document.querySelector('#lightbox .lb-' + dir);
      if (link && !link.querySelector('span')) {
        link.insertAdjacentHTML('beforeend', '<span class="carousel-control-' + dir + '-icon" aria-hidden="true"></span>');
      }
    });
  });

  let albums = [];
  let currentPage = 1;
  let totalPages = 0;

  document.addEventListener('DOMContentLoaded', function () {
    albums = document.querySelectorAll('.gallery-box');
    totalPages = Math.ceil(albums.length / ITEMS_PER_PAGE);

    document.getElementById('firstBtn').addEventListener('click', () => showPage(1));
    document.getElementById('prevBtn').addEventListener('click', () => showPage(currentPage - 1));
    document.getElementById('nextBtn').addEventListener('click', () => showPage(currentPage + 1));
    document.getElementById('lastBtn').addEventListener('click', () => showPage(totalPages));

    // Clicking anywhere on an album card opens it; the news link keeps working.
    document.querySelector('.gallery-container').addEventListener('click', function (e) {
      const album = e.target.closest('.gallery-box');
      if (album && !e.target.closest('a')) album.querySelector('.thumbnail a').click();
    });

    showPage(1);
  });

  function showPage(page) {
    if (page < 1 || page > totalPages) return;
    currentPage = page;

    const start = (page - 1) * ITEMS_PER_PAGE;
    albums.forEach((album, i) => {
      album.classList.toggle('visible', i >= start && i < start + ITEMS_PER_PAGE);
    });

    renderPageNumbers();
    document.getElementById('firstBtn').disabled = page === 1;
    document.getElementById('prevBtn').disabled = page === 1;
    document.getElementById('nextBtn').disabled = page === totalPages;
    document.getElementById('lastBtn').disabled = page === totalPages;

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Page numbers of the range that holds the current page, e.g. "6 | 7 | 8 | 9 | 10 | ...".
  function renderPageNumbers() {
    const container = document.getElementById('pageNumbers');
    container.innerHTML = '';

    const rangeStart = Math.floor((currentPage - 1) / PAGES_PER_RANGE) * PAGES_PER_RANGE + 1;
    const rangeEnd = Math.min(rangeStart + PAGES_PER_RANGE - 1, totalPages);

    for (let i = rangeStart; i <= rangeEnd; i++) {
      if (i > rangeStart) container.appendChild(separator());
      const button = pageButton(String(i), () => showPage(i));
      button.id = `page-${i}`;
      button.classList.toggle('active', i === currentPage);
      container.appendChild(button);
    }

    if (rangeEnd < totalPages) {
      container.appendChild(separator());
      container.appendChild(pageButton('...', () => showPage(rangeEnd + 1)));
    }
  }

  function pageButton(label, onClick) {
    const button = document.createElement('button');
    button.textContent = label;
    button.addEventListener('click', onClick);
    return button;
  }

  function separator() {
    const span = document.createElement('span');
    span.className = 'page-separator';
    span.textContent = '|';
    return span;
  }
})();
