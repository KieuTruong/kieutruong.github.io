---
title: "Publications"
layout: gridlay
sitemap: false
permalink: /publications/
---

<h1 class="page-title">Publications</h1>
<p class="page-lead">Journal articles, patents and conference contributions. My name is highlighted; † marks co-first authorship and * co-corresponding authorship.</p>

<div class="jumbotron" markdown="0">
{% include scholar_stats.html %}
</div>

{% comment %} Submitted manuscripts only appear once ref.bib has an @unpublished entry {% endcomment %}
{% capture submitted %}{% bibliography --query @unpublished %}{% endcapture %}

{% comment %} Entry counts: shown in the badges and used to start each section's countdown numbering {% endcomment %}
{% capture n_submitted %}{% bibliography_count --query @unpublished %}{% endcapture %}
{% capture n_articles %}{% bibliography_count --query @article %}{% endcapture %}
{% capture n_patents %}{% bibliography_count --query @misc %}{% endcapture %}
{% capture n_proceedings %}{% bibliography_count --query @inproceedings %}{% endcapture %}

<div class="chips" markdown="0">
  {% if submitted contains "<li" %}<a class="chip" href="#submitted">Submitted manuscripts</a>{% endif %}
  <a class="chip" href="#articles">Journal articles</a>
  <a class="chip" href="#patents">Patents</a>
  <a class="chip" href="#proceedings">Conference proceedings</a>
</div>

{% if submitted contains "<li" %}
<div class="jumbotron pub-section" style="--pub-start: {{ n_submitted | strip | plus: 1 }}" markdown="0">
<h3 class="section-title" id="submitted">Submitted manuscripts <span class="count-badge">{{ n_submitted | strip }}</span></h3>
{{ submitted }}
</div>
{% endif %}

{% comment %} Journal articles are split into years, newest first; numbering counts down across the whole section {% endcomment %}
<div class="jumbotron pub-section" style="--pub-start: {{ n_articles | strip | plus: 1 }}" markdown="0">
<h3 class="section-title" id="articles">Refereed journal articles <span class="count-badge">{{ n_articles | strip }}</span></h3>
{% bibliography --query @article --group_by year --group_order descending %}
</div>

<div class="jumbotron pub-section" style="--pub-start: {{ n_patents | strip | plus: 1 }}" markdown="0">
<h3 class="section-title" id="patents">Patents <span class="count-badge">{{ n_patents | strip }}</span></h3>
{% bibliography --query @misc %}
</div>

<div class="jumbotron pub-section" style="--pub-start: {{ n_proceedings | strip | plus: 1 }}" markdown="0">
<h3 class="section-title" id="proceedings">Refereed conference proceedings <span class="count-badge">{{ n_proceedings | strip }}</span></h3>
{% bibliography --query @inproceedings %}
</div>

<!-- Dimensions citation badges (one script for every badge on the page) -->
<script async src="https://badge.dimensions.ai/badge.js" charset="utf-8"></script>
