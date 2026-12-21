---
title: "Reading Seminar"
layout: page
permalink: /seminar/
main_nav: true
page_css: [seminar]
page_js: [seminar]
---

{% assign all_years = '' | split: ',' %}
{% for post in site.data.seminar %}
  {% assign post_year = post.date | date: '%Y' %}
  {% unless all_years contains post_year %}
    {% assign all_years = all_years | push: post_year %}
  {% endunless %}
{% endfor %}
{% assign years = all_years | uniq | sort | reverse %}

<div class="year-tabs">
  {% for year in years %}
    <button class="year-tab{% if forloop.first %} active{% endif %}" data-year="{{ year }}" onclick="selectYear('{{ year }}')">{{ year }}</button>
  {% endfor %}
</div>

<div class="year-sections">
  {% for year in years %}
    {% comment %}
      Order by a normalized YYYYMMDD key, never by the raw `date` text: sorting
      the text puts 2026.11.6 above 2026.11.13. Parsing the date first makes the
      order independent of how it was typed in seminar.yml (2026.11.6,
      2026.11.06, 2026-11-06). The padded file position appended to each key
      keeps same-day entries in a fixed order and points back to the entry.
    {% endcomment %}
    {% assign sort_keys = '' | split: ',' %}
    {% for post in site.data.seminar %}
      {% assign post_year = post.date | date: '%Y' %}
      {% if post_year == year %}
        {% assign position = forloop.index0 | plus: 100000 %}
        {% assign sort_key = post.date | date: '%Y%m%d' | append: '-' | append: position %}
        {% assign sort_keys = sort_keys | push: sort_key %}
      {% endif %}
    {% endfor %}
    {% assign sort_keys = sort_keys | sort | reverse %}
    {% assign year_posts = '' | split: ',' %}
    {% for sort_key in sort_keys %}
      {% assign position = sort_key | split: '-' | last | minus: 100000 %}
      {% assign year_posts = year_posts | push: site.data.seminar[position] %}
    {% endfor %}
    {% assign half = year_posts.size | plus: 1 | divided_by: 2 %}
    <div class="year-section{% if forloop.first %} active{% endif %}" data-year="{{ year }}">
      <div class="post-list">
        <div class="post-column">
          {% for post in year_posts %}
            {% if forloop.index0 < half %}
              {% include seminar_post.html post=post %}
            {% endif %}
          {% endfor %}
        </div>
        <div class="post-column">
          {% for post in year_posts %}
            {% if forloop.index0 >= half %}
              {% include seminar_post.html post=post %}
            {% endif %}
          {% endfor %}
        </div>
      </div>
    </div>
  {% endfor %}
</div>
