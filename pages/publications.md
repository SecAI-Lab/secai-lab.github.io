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
        <input type="text" class="search-input" id="search-input" placeholder="Search publications by title, authors, or venue...">
    </div>


    <div class="filter-buttons">
      <button class="filter-btn active" data-filter="all">All Publications</button>
      <button class="filter-btn" data-filter="international">International</button>
      <button class="filter-btn" data-filter="domestic">Domestic</button>
      <button class="filter-btn" data-filter="workshop">Workshop</button>
    </div>

</div>

<div id="publications-content">
    <div class="highlighted-section" id="highlighted-section">
        <h2 class="section-title">Featured Publications</h2>

        <div class="featured-grid">
            {% for publi in site.data.publist-international %}
            {% if publi.highlight == 1 %}
            <div class="featured-publication" data-type="international" data-year="{{ publi.link.display | slice: -4, 4 }}">
                <div class="publication-header">
                    {% if publi.image %}
                    <img src="{{ '/assets/images/pubs/' | relative_url }}{{ publi.image }}" class="publication-image" alt="{{ publi.title }}">
                    {% endif %}
                    <div class="publication-content">
                        <h3 class="publication-title">{{ publi.title }}</h3>
                        <p class="publication-authors">{{ publi.authors }}</p>
                        <p class="publication-venue">{{ publi.link.display }}{% if publi.link2.display contains "Award" %}<span class="award-badge">{{ publi.link2.display | strip }}</span>{% endif %}</p>
                    </div>
                </div>

                {% if publi.description %}
                <div class="abstract-container">
                    <div class="publication-description description-preview" onclick="toggleDescription(this)">
                        {{ publi.description }}
                    </div>
                </div>
                {% endif %}

                <div class="publication-links">
                    {% include publication_links.html publi=publi class="publication-link" %}
                </div>
            </div>
            {% endif %}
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

</div>
