---
title: "About"
description: "Education, academic experience, grants, awards, teaching and peer review of Dr. Thuy-Kieu Truong, materials scientist at VinUniversity, Hanoi."
layout: gridlay
permalink: /about/
---

<h1 class="page-title">About</h1>

{% for member in site.data.pi %}
<div class="profile-card" markdown="0">
  <img src="{{ site.baseurl }}/images/{{ member.photo }}" width="535" height="549" alt="{{ member.name }}">
  <div>
    <h2>{{ member.name }}</h2>
    <p class="profile-info">{{ member.info }}{% if member.location %}, {{ member.location }}{% endif %}</p>
    <p>I am a materials scientist specializing in energy materials and electrochemical energy systems. My doctoral research was on carbon nanotube sheets and yarns for energy storage, liquid crystal displays and smart actuators. I now design nanomaterials and electrocatalysts for sustainable energy conversion and environmental applications.</p>
    {% include profile_links.html member=member %}
  </div>
</div>

<div class="jumbotron" markdown="0">
  <h2 class="section-title">Education</h2>
  <ul class="timeline has-logos">
    {% for education in member.education %}
      {% assign edu_date = education | split: ")" | first | remove: "(" %}
      {% assign edu_text = education | remove_first: "(" | remove_first: edu_date | remove_first: ")" | strip %}
      <li>{% include institution_logo.html text=edu_text %}<span class="tl-date">{{ edu_date | replace: "-", "–" }}</span><span class="tl-text">{{ edu_text }}</span></li>
    {% endfor %}
  </ul>
</div>
{% endfor %}

<div class="jumbotron" markdown="0">
  <h2 class="section-title">Academic experience</h2>
  <ul class="timeline has-logos">
    {% for job in site.data.experience %}
      <li>{% include institution_logo.html text=job.place %}<span class="tl-date">{{ job.date }}</span><span class="tl-text"><b>{{ job.role }}</b><br>{{ job.place }}</span></li>
    {% endfor %}
  </ul>
</div>

{% comment %} Current grants (highlight: true in _data/grants.yml) are listed; earlier ones fold away. Same for research and student awards. {% endcomment %}
{% assign current = site.data.grants | where: "highlight", true %}
{% assign n_earlier = site.data.grants | size | minus: current.size %}
<div class="jumbotron" id="grants" markdown="0">
  <h2 class="section-title">Grants</h2>
  <ul class="timeline">
    {% for grant in current %}{% include grant_item.html grant=grant.name %}{% endfor %}
  </ul>
  {% if n_earlier > 0 %}
  <details class="more">
    <summary>{{ n_earlier }} earlier grants and fellowships</summary>
    <ul class="timeline">
      {% for grant in site.data.grants %}{% unless grant.highlight %}{% include grant_item.html grant=grant.name %}{% endunless %}{% endfor %}
    </ul>
  </details>
  {% endif %}
</div>

{% assign career = site.data.awards | where: "career", true %}
{% assign n_student = site.data.awards | size | minus: career.size %}
<div class="jumbotron" id="awards" markdown="0">
  <h2 class="section-title">Awards</h2>
  <ul class="timeline">
    {% for award in career %}{% include award_item.html award=award.name %}{% endfor %}
  </ul>
  {% if n_student > 0 %}
  <details class="more">
    <summary>{{ n_student }} student awards</summary>
    <ul class="timeline">
      {% for award in site.data.awards %}{% unless award.career %}{% include award_item.html award=award.name %}{% endunless %}{% endfor %}
    </ul>
  </details>
  {% endif %}
</div>

<div class="jumbotron" id="teaching" markdown="0">
  <h2 class="section-title">Teaching</h2>
  <ul class="timeline">
    {% for t in site.data.teaching %}
      <li><span class="tl-date">{{ t.date }}</span><span class="tl-text"><b>{{ t.course }}</b>, {{ t.place }} <span class="tl-tag">{{ t.role }}</span><br>{{ t.note }}</span></li>
    {% endfor %}
  </ul>
</div>

<div class="jumbotron" markdown="0">
  <h2 class="section-title">Peer review</h2>
  <ul class="timeline">
    {% for peer_review in site.data.peer_reviews %}
      <li><span class="tl-date">{{ peer_review.year }}</span><span class="tl-text">{{ peer_review.role }}, {{ peer_review.name | remove_first: "Journal, " }}</span></li>
    {% endfor %}
  </ul>
</div>

<div class="jumbotron" markdown="0">
  <h2 class="section-title">Students and mentoring</h2>
  <ul class="timeline">
    {% for student in site.data.people %}
      <li><span class="tl-date">{{ student.year }}</span><span class="tl-text">{{ student.name }}, {{ student.degree }}, {{ student.location }}</span></li>
    {% endfor %}
  </ul>
</div>
