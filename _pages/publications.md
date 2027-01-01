---
title: "Publications"
description: "Journal articles, patents and conference papers by Dr. Thuy-Kieu Truong on light absorbers, electrocatalysis, hydrogen from seawater and carbon nanotubes."
layout: gridlay
permalink: /publications/
# Topic buttons: id is the topic field of the entries in assets/ref.bib
topics:
  - id: light
    name: Light absorbers
  - id: catalysis
    name: Electrocatalysis and hydrogen
  - id: carbon
    name: Nanotubes and graphene
  - id: electronics
    name: Electronics and nanoparticles
---

<h1 class="page-title">Publications</h1>
<p class="page-lead">My name is highlighted; † marks co-first authorship and * <span class="nb">co-corresponding</span> authorship.</p>

<div class="jumbotron" markdown="0">
{% include scholar_stats.html %}
</div>

{% comment %} Entry counts: shown in the badges and used to start each section's countdown numbering {% endcomment %}
{% capture n_submitted %}{% bibliography_count --query @unpublished %}{% endcapture %}
{% capture n_articles %}{% bibliography_count --query @article %}{% endcapture %}
{% capture n_patents %}{% bibliography_count --query @misc %}{% endcapture %}
{% capture n_proceedings %}{% bibliography_count --query @inproceedings %}{% endcapture %}
{% assign n_submitted = n_submitted | strip | plus: 0 %}

{% comment %} Filters, run by assets/javascript/pubfilter.js; a link such as /publications/?topic=light opens the page filtered {% endcomment %}
<div class="pub-filter" id="pub-filter" markdown="0" hidden>
  <div class="pub-filter-row" role="group" aria-label="Topic">
    <button type="button" data-topic="" aria-pressed="true">All topics</button>
    {% for t in page.topics %}<button type="button" data-topic="{{ t.id }}" aria-pressed="false">{{ t.name }}</button>{% endfor %}
  </div>
  <div class="pub-filter-row">
    <button type="button" id="pub-lead" aria-pressed="false">First or corresponding author</button>
    <label>Year <select id="pub-year"><option value="">All</option></select></label>
    <span id="pub-status" role="status"></span>
  </div>
</div>

<p class="pub-jump" markdown="0">Jump to <a href="#articles">articles</a>, {% if n_submitted > 0 %}<a href="#submitted">submitted manuscripts</a>, {% endif %}<a href="#patents">patents</a> or <a href="#proceedings">conference proceedings</a></p>

{% comment %} Journal articles are split into years, newest first; numbering counts down across the whole section {% endcomment %}
<div class="jumbotron pub-section" style="--pub-start: {{ n_articles | strip | plus: 1 }}" markdown="0">
<h2 class="section-title" id="articles">Refereed journal articles <span class="count-badge">{{ n_articles | strip }}</span></h2>
{% bibliography --query @article --group_by year --group_order descending %}
</div>

{% comment %} Submitted manuscripts only appear once ref.bib has an @unpublished entry {% endcomment %}
{% if n_submitted > 0 %}
<div class="jumbotron pub-section" style="--pub-start: {{ n_submitted | plus: 1 }}" markdown="0">
<h2 class="section-title" id="submitted">Submitted manuscripts <span class="count-badge">{{ n_submitted }}</span></h2>
{% bibliography --query @unpublished %}
</div>
{% endif %}

<div class="jumbotron pub-section" style="--pub-start: {{ n_patents | strip | plus: 1 }}" markdown="0">
<h2 class="section-title" id="patents">Patents <span class="count-badge">{{ n_patents | strip }}</span></h2>
{% bibliography --query @misc %}
</div>

<div class="jumbotron pub-section" style="--pub-start: {{ n_proceedings | strip | plus: 1 }}" markdown="0">
<h2 class="section-title" id="proceedings">Refereed conference proceedings <span class="count-badge">{{ n_proceedings | strip }}</span></h2>
{% bibliography --query @inproceedings %}
</div>

<script src="{{ '/assets/javascript/pubfilter.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<!-- Dimensions citation badges (one script for every badge on the page) -->
<script async src="https://badge.dimensions.ai/badge.js" charset="utf-8"></script>
