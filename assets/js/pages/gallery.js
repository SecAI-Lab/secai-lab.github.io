// Gallery page: lightbox options and client-side pagination of the albums.

// Lightbox and jQuery are loaded by the footer, so configure them after load.
window.addEventListener('load', function() {
  lightbox.option({
    albumLabel: '%1 / %2',
    wrapAround: true,
    fadeDuration: 300,
    imageFadeDuration: 300,
    resizeDuration: 300,
    positionFromTop: 60
  });

  // Use the same arrows as the home page carousel.
  ['prev', 'next'].forEach(function(dir) {
    var link = document.querySelector('#lightbox .lb-' + dir);
    if (link && !link.querySelector('span')) {
      link.insertAdjacentHTML('beforeend', '<span class="carousel-control-' + dir + '-icon" aria-hidden="true"></span>');
    }
  });
});

let currentPage = 1;
const itemsPerPage = 9;
const pagesPerRange = 5;
let totalItems = 0;
let totalPages = 0;

document.addEventListener('DOMContentLoaded', function() {
  const galleryBoxes = document.querySelectorAll('.gallery-box');
  totalItems = galleryBoxes.length;
  totalPages = Math.ceil(totalItems / itemsPerPage);

  createPageNumbers();
  showPage(1);
});

function createPageNumbers() {
  const pageNumbersContainer = document.getElementById('pageNumbers');
  pageNumbersContainer.innerHTML = '';

  if (totalPages <= pagesPerRange) {
    // Show all pages if 5 or fewer
    for (let i = 1; i <= totalPages; i++) {
      addPageButton(i, pageNumbersContainer);
      if (i < totalPages) addSeparator(pageNumbersContainer);
    }
  } else {
    // Range-based pagination for more than 5 pages
    createRangePagination(pageNumbersContainer);
  }
}

function createRangePagination(container) {
  const currentRange = Math.ceil(currentPage / pagesPerRange);
  const totalRanges = Math.ceil(totalPages / pagesPerRange);

  const rangeStart = (currentRange - 1) * pagesPerRange + 1;
  const rangeEnd = Math.min(rangeStart + pagesPerRange - 1, totalPages);

  // Show current range of pages
  for (let i = rangeStart; i <= rangeEnd; i++) {
    addPageButton(i, container);
    if (i < rangeEnd) addSeparator(container);
  }

  // Add ellipsis if there are more pages after current range
  if (currentRange < totalRanges) {
    addSeparator(container);
    addEllipsis(container);
  }
}

function addPageButton(pageNum, container) {
  const pageBtn = document.createElement('button');
  pageBtn.textContent = pageNum;
  pageBtn.onclick = () => showPage(pageNum);
  pageBtn.id = `page-${pageNum}`;
  container.appendChild(pageBtn);
}

function addSeparator(container) {
  const separator = document.createElement('span');
  separator.className = 'page-separator';
  separator.textContent = '|';
  container.appendChild(separator);
}

function addEllipsis(container) {
  const ellipsis = document.createElement('button');
  ellipsis.className = 'pagination-ellipsis';
  ellipsis.textContent = '...';
  ellipsis.onclick = () => {
    // Move to the first page of the next range
    const nextRange = Math.ceil(currentPage / pagesPerRange) + 1;
    showPage(Math.min((nextRange - 1) * pagesPerRange + 1, totalPages));
  };
  container.appendChild(ellipsis);
}

function showPage(page) {
  const galleryBoxes = document.querySelectorAll('.gallery-box');
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  galleryBoxes.forEach((box, i) => {
    box.classList.toggle('visible', i >= startIndex && i < endIndex);
  });

  currentPage = page;

  // Regenerate pagination buttons to show correct range
  createPageNumbers();

  const currentPageBtn = document.getElementById(`page-${page}`);
  if (currentPageBtn) {
    currentPageBtn.classList.add('active');
  }

  document.getElementById('firstBtn').disabled = (page === 1);
  document.getElementById('prevBtn').disabled = (page === 1);
  document.getElementById('nextBtn').disabled = (page === totalPages);
  document.getElementById('lastBtn').disabled = (page === totalPages);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function changePage(direction) {
  const newPage = currentPage + direction;
  if (newPage >= 1 && newPage <= totalPages) {
    showPage(newPage);
  }
}

function goToFirstPage() {
  showPage(1);
}

function goToLastPage() {
  showPage(totalPages);
}
