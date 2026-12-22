// Gallery page: Lightbox options and client-side pagination of the albums.
document.addEventListener('DOMContentLoaded', function () {
  const ITEMS_PER_PAGE = 9;
  const PAGES_PER_RANGE = 5; // page numbers shown at once: 1 2 3 4 5 ...

  const albums = document.querySelectorAll('.gallery-box');
  const totalPages = Math.max(1, Math.ceil(albums.length / ITEMS_PER_PAGE));
  const pageNumbers = document.getElementById('pageNumbers');
  const firstBtn = document.getElementById('firstBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const lastBtn = document.getElementById('lastBtn');
  let currentPage = 1;

  // Lightbox builds its own DOM once the page has loaded.
  window.addEventListener('load', function () {
    lightbox.option({
      albumLabel: '%1 / %2',
      wrapAround: true,
      fadeDuration: 300, // ms
      imageFadeDuration: 300,
      resizeDuration: 300,
      positionFromTop: 60 // px
    });

    // Use the same arrows as the home page carousel.
    ['prev', 'next'].forEach(function (dir) {
      const link = document.querySelector('#lightbox .lb-' + dir);
      if (link && !link.querySelector('span')) {
        link.insertAdjacentHTML('beforeend', '<span class="carousel-control-' + dir + '-icon" aria-hidden="true"></span>');
      }
    });
  });

  firstBtn.addEventListener('click', () => showPage(1));
  prevBtn.addEventListener('click', () => showPage(currentPage - 1));
  nextBtn.addEventListener('click', () => showPage(currentPage + 1));
  lastBtn.addEventListener('click', () => showPage(totalPages));

  // Clicking anywhere on an album card opens it; the news link keeps working.
  document.querySelector('.gallery-container').addEventListener('click', function (e) {
    const album = e.target.closest('.gallery-box');
    if (album && !e.target.closest('a')) album.querySelector('.thumbnail a').click();
  });

  showPage(1);

  function showPage(page) {
    if (page < 1 || page > totalPages) return;
    currentPage = page;

    const start = (page - 1) * ITEMS_PER_PAGE;
    albums.forEach((album, i) => {
      album.classList.toggle('visible', i >= start && i < start + ITEMS_PER_PAGE);
    });

    renderPageNumbers();
    firstBtn.disabled = prevBtn.disabled = page === 1;
    nextBtn.disabled = lastBtn.disabled = page === totalPages;

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Page numbers of the range that holds the current page, e.g. "6 | 7 | 8 | 9 | 10 | ...".
  function renderPageNumbers() {
    pageNumbers.innerHTML = '';

    const rangeStart = Math.floor((currentPage - 1) / PAGES_PER_RANGE) * PAGES_PER_RANGE + 1;
    const rangeEnd = Math.min(rangeStart + PAGES_PER_RANGE - 1, totalPages);

    for (let i = rangeStart; i <= rangeEnd; i++) {
      if (i > rangeStart) pageNumbers.appendChild(separator());
      const button = pageButton(String(i), () => showPage(i));
      button.id = `page-${i}`;
      button.classList.toggle('active', i === currentPage);
      pageNumbers.appendChild(button);
    }

    if (rangeEnd < totalPages) {
      pageNumbers.appendChild(separator());
      pageNumbers.appendChild(pageButton('...', () => showPage(rangeEnd + 1)));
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
});
