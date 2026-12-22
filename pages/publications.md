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
      {% for pub in featured_pubs %}
      <article class="featured-publication" data-type="international">
        <div class="publication-top">
          <div class="publication-figure">
            {% if pub.image %}<img src="{{ '/assets/images/pubs/' | relative_url }}{{ pub.image }}" alt="" loading="lazy">{% endif %}
          </div>
          <div class="publication-header">
            <h3 class="publication-title">{{ pub.title }}</h3>
            <p class="publication-authors">{{ pub.authors }}</p>
            <p class="publication-venue">{% include publication_venue.html pub=pub %}</p>
          </div>
        </div>
        <div class="publication-abstract">
          {% if pub.abstract %}
          <div class="abstract" id="abstract-{{ forloop.index }}">
            <p>{{ pub.abstract }}</p>
          </div>
          <button type="button" class="abstract-toggle" aria-expanded="false" aria-controls="abstract-{{ forloop.index }}">
            <span>Read more</span><i class="bi bi-chevron-down" aria-hidden="true"></i>
          </button>
          {% endif %}
        </div>
        <div class="publication-links">
          {% include publication_links.html pub=pub class="publication-link" %}
        </div>
      </article>
      {% endfor %}
    </div>
  </div>

  <div class="year-section" id="international-section">
    <h2 class="section-title">International Conferences and Journals</h2>
    {% for pub in site.data.publist-international %}
    {% include publication_entry.html pub=pub type="international" %}
    {% endfor %}
  </div>

  <div class="year-section" id="domestic-section">
    <h2 class="section-title">Domestic Conferences and Journals</h2>
    {% for pub in site.data.publist-domestic %}
    {% include publication_entry.html pub=pub type="domestic" %}
    {% endfor %}
  </div>

  <div class="year-section" id="workshop-section">
    <h2 class="section-title">Workshops and Posters</h2>
    {% for pub in site.data.publist-workshops %}
    {% include publication_entry.html pub=pub type="workshop" %}
    {% endfor %}
  </div>

  <div id="no-results" class="no-results" hidden>
    <i class="bi bi-search" aria-hidden="true"></i>
    <h3>No publications found</h3>
    <p>Try a different search term or filter.</p>
  </div>
</div>
