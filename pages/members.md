---
title: "Lab Members"
layout: page
permalink: /members/
main_nav: true
sitemap: true
page_css: [members]
---

{% assign member_photos = '/assets/images/members/' | relative_url %}
<h3 class="member-group-title">Leader</h3>

{% for member in site.data.leader %}

<div class="leader-container">
  <img src="{{ member_photos }}{{ member.photo }}" class="img-responsive" />

  <div class="leader-info">
    <h5>{{ member.name }}</h5>
    <em>{{ member.info }}</em>
    <ul>
      {% for item in member.education %}
      <li>{{ item | markdownify | remove: '<p>' | remove: '</p>' | strip }}</li>
      {% endfor %}
    </ul>
  </div>
</div>
{% endfor %}

{% assign group = site.data.phd_students %}
{% if group.size > 0 %}
<h3 class="member-group-title">Ph.D. Student{% if group.size > 1 %}s{% endif %}</h3>
{% include member_grid.html members=group %}
{% endif %}

{% assign group = site.data.phd_ms_students %}
{% if group.size > 0 %}
<h3 class="member-group-title">M.S./Ph.D. Student{% if group.size > 1 %}s{% endif %}</h3>
{% include member_grid.html members=group %}
{% endif %}

{% assign group = site.data.ms_students %}
{% if group.size > 0 %}
<h3 class="member-group-title">M.S. Student{% if group.size > 1 %}s{% endif %}</h3>
{% include member_grid.html members=group %}
{% endif %}

{% assign group = site.data.ug_students %}
{% if group.size > 0 %}
<h3 class="member-group-title">Undergraduate Student{% if group.size > 1 %}s{% endif %}</h3>
{% include member_grid.html members=group %}
{% endif %}

<h3 class="member-group-title">Alumni</h3>

<div class="alumni-grid">
{% for alumni in site.data.alumni_members %}
  <div class="alumni-card">
    <img src="{{ member_photos }}{{ alumni.photo }}" class="img-responsive"/>

    <div class="alumni-info">
      <h5>{{ alumni.name }}</h5>

      {% if alumni.affiliation %}
        <em class="alumni-affiliation">{{ alumni.affiliation }}</em>
      {% endif %}

      {% if alumni.course %}
        <em><strong>Course:</strong> {{ alumni.course }}</em>
      {% endif %}

      {% if alumni.left %}
        <em><strong>Left:</strong> {{ alumni.left }}</em>
      {% endif %}
    </div>

  </div>
{% endfor %}
</div>

<h3 class="member-group-title">Visiting Students</h3>

<div class="visiting-list">
{% for visitor in site.data.visiting_members %}
<p><em>{{ visitor.name }}{% if visitor.affiliation %} ({{ visitor.affiliation }}){% endif %}</em></p>
{% endfor %}
</div>
