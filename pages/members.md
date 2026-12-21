---
title: "Lab Members"
layout: page
permalink: /members/
main_nav: true
sitemap: true
page_css: [members]
---

{% assign member_photos = '/assets/images/members/' | relative_url %}
<h3> Leader </h3>

{% for member in site.data.team_members %}

<div class="leader-container">
  <img src="{{ member_photos }}{{ member.photo }}" class="img-responsive" />

  <div class="leader-info">
    <h5>{{ member.name }}</h5>
    <em>{{ member.info }}</em>
    <ul>
      <li>{{ member.education1 }}</li>
      <li>{{ member.education2 }}</li>
      <li>{{ member.education3 }}</li>
      <li>{{ member.education4 }}</li>
    </ul>
  </div>
</div>
{% endfor %}

<h4> Ph.D. Student(s) </h4>
{% include member_grid.html members=site.data.phd_students %}

<h4> M.S./Ph.D. Student(s) </h4>
{% include member_grid.html members=site.data.phd_ms_students %}

<h4> Master Student(s) </h4>
{% include member_grid.html members=site.data.msb_students %}

<h4> Undergraduate Student(s) </h4>
{% include member_grid.html members=site.data.ug_students %}

<br>
<h4> Alumni </h4>

<div class="alumni-grid">
{% for alumni in site.data.alumni_members %}
  {% if alumni.name contains "(" %}
    {% assign alumni_name_parts = alumni.name | split: " (" %}
    {% assign alumni_display_name = alumni_name_parts[0] %}
    {% assign alumni_affiliation = alumni_name_parts[1] | remove: ")" %}
  {% else %}
    {% assign alumni_display_name = alumni.name %}
    {% assign alumni_affiliation = "" %}
  {% endif %}
  <div class="alumni-card">
    <img src="{{ member_photos }}{{ alumni.photo }}" class="img-responsive"/>

    <div class="alumni-info">
      <h5>{{ alumni_display_name }}</h5>

      {% if alumni_affiliation != "" %}
        <em class="alumni-affiliation">{{ alumni_affiliation }}</em>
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

<br>
<h4> Visiting </h4>

{% for visitor in site.data.visiting_members %}

  <p>
    <em>{{ visitor.name }}</em>
    {% if visitor.info %}
      — {{ visitor.info }}
    {% endif %}
    {% if visitor.period %}
      ({{ visitor.period }})
    {% endif %}
  </p>
{% endfor %}
