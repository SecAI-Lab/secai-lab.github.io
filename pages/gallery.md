---
title: "Gallery"
layout: page
sitemap: false
permalink: /gallery/
main_nav: true
lightbox: true
page_css: [gallery]
page_js: [gallery]
---

{% assign gallery_dir = '/assets/images/gallery/' | relative_url %}
<div class="gallery-container">
  {% for group in site.data.gallery %}
    <div class="gallery-box" data-index="{{ forloop.index0 }}">
      <!-- 대표 이미지 썸네일 -->
      <div class="thumbnail">
        <a href="{{ gallery_dir }}{{ group.images[0].filename }}"
           data-lightbox="group{{ forloop.index }}"
           data-title="{{ group.title }}<br><small>{{ group.images[0].date }}</small>">
          <img src="{{ gallery_dir }}{{ group.images[0].filename }}" alt="{{ group.title }}" loading="lazy">
        </a>
        {% if group.images.size > 1 %}
          <span class="photo-count"><i class="bi bi-images"></i> {{ group.images.size }}</span>
        {% endif %}
      </div>

      <!-- 숨겨진 이미지들 -->
      <div class="hidden-images">
        {% for image in group.images offset:1 %}
          <a href="{{ gallery_dir }}{{ image.filename }}"
             data-lightbox="group{{ forloop.parentloop.index }}"
             data-title="{{ group.title }}<br><small>{{ image.date }}</small>"></a>
        {% endfor %}
      </div>

      <div class="gallery-info">
        <!-- 제목 -->
        <div class="gallery-title">{{ group.title }}{% if group.news %} <a class="news-badge" href="{{ group.news }}" target="_blank" rel="noopener" title="관련 기사 보기"><i class="bi bi-newspaper"></i></a>{% endif %}</div>

        <!-- 날짜 -->
        {% if group.images[0].date %}
          <div class="gallery-date">{{ group.images[0].date }}</div>
        {% endif %}
      </div>
    </div>

{% endfor %}

</div>

<!-- Pagination Controls -->
<div class="pagination-controls">
  <button id="firstBtn" onclick="goToFirstPage()">&lt;&lt;</button>
  <button id="prevBtn" onclick="changePage(-1)">&lt;</button>
  <div id="pageNumbers"></div>
  <button id="nextBtn" onclick="changePage(1)">&gt;</button>
  <button id="lastBtn" onclick="goToLastPage()">&gt;&gt;</button>
</div>
