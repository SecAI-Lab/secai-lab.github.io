---
title: "Publications"
layout: page
permalink: /publications/
main_nav: true
sitemap: true
page_css: [publications]
page_js: [publications]
---

<div class="search-filter-section">
  <div class="search-container">
    <i class="bi bi-search" aria-hidden="true"></i>
    <input type="search" class="search-input" id="search-input" placeholder="Search by title, author, or venue" aria-label="Search publications">
  </div>

  <div class="filter-buttons" role="group" aria-label="Publication type">
    <button class="filter-btn active" data-filter="all" aria-pressed="true">All Publications</button>
    <button class="filter-btn" data-filter="international" aria-pressed="false">International</button>
    <button class="filter-btn" data-filter="domestic" aria-pressed="false">Domestic</button>
    <button class="filter-btn" data-filter="workshop" aria-pressed="false">Workshop</button>
  </div>
</div>

<div id="publications-content">
  <div class="highlighted-section" id="highlighted-section">
    <h2 class="section-title">Featured Publications</h2>

    <div class="featured-grid">
      {% assign featured_pubs = site.data.publist-international | where: "featured", true %}
      {% for publi in featured_pubs %}
      <article class="featured-publication" data-type="international">
        <div class="publication-top">
          <div class="publication-figure">
            {% if publi.image %}<img src="{{ '/assets/images/pubs/' | relative_url }}{{ publi.image }}" alt="" loading="lazy">{% endif %}
          </div>
          <div class="publication-header">
            <h3 class="publication-title">{{ publi.title }}</h3>
            <p class="publication-authors">{{ publi.authors }}</p>
            <p class="publication-venue">{% include publication_venue.html publi=publi %}</p>
          </div>
        </div>
        <div class="publication-abstract">
          {% if publi.abstract %}
          <div class="abstract" id="abstract-{{ forloop.index }}">
            <p>{{ publi.abstract }}</p>
          </div>
          <button type="button" class="abstract-toggle" aria-expanded="false" aria-controls="abstract-{{ forloop.index }}">
            <span>Read more</span><i class="bi bi-chevron-down" aria-hidden="true"></i>
          </button>
          {% endif %}
        </div>
        <div class="publication-links">
          {% include publication_links.html publi=publi class="publication-link" %}
        </div>
      </article>
      {% endfor %}
    </div>
  </div>

  <div class="year-section" id="international-section">
    <h2 class="section-title">International Conferences and Journals</h2>
    {% for publi in site.data.publist-international %}
    {% include publication_entry.html publi=publi type="international" %}
    {% endfor %}
  </div>

  <div class="year-section" id="domestic-section">
    <h2 class="section-title">Domestic Conferences and Journals</h2>
    {% for publi in site.data.publist-domestic %}
    {% include publication_entry.html publi=publi type="domestic" %}
    {% endfor %}
  </div>

  <div class="year-section" id="workshops-section">
    <h2 class="section-title">Workshops and Posters</h2>
    {% for publi in site.data.publist-workshops %}
    {% include publication_entry.html publi=publi type="workshop" %}
    {% endfor %}
  </div>

  <div id="no-results" class="no-results" hidden>
    <i class="bi bi-search" aria-hidden="true"></i>
    <h3>No publications found</h3>
    <p>Try a different search term or filter.</p>
  </div>
</div>
