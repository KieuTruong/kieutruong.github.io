---
title: "Highlights"
layout: gridlay
sitemap: false
permalink: /highlights/
---

{% comment %}
  Awards come from _data/awards.yml, projects from _data/grants.yml, key results from
  _data/highlights.yml, and citations, patents and counts from assets/ref.bib.
  Grants and awards are stored as "YEAR, title, organization [role]".
{% endcomment %}
{% capture n_articles %}{% bibliography_count --query @article %}{% endcapture %}
{% capture n_first %}{% bibliography_count --query @article[author^=Truong..Thuy.Kieu] %}{% endcapture %}
{% capture n_cofirst %}{% bibliography_count --query @article[role=co-first] %}{% endcapture %}
{% capture n_cocorr %}{% bibliography_count --query @article[role=co-corresponding] %}{% endcapture %}
{% assign n_lead = n_first | plus: n_cofirst | plus: n_cocorr %}
{% capture n_patents %}{% bibliography_count --query @misc %}{% endcapture %}
{% capture n_granted %}{% bibliography_count --query @misc[note~=Patent.No] %}{% endcapture %}
{% assign n_pending = n_patents | minus: n_granted %}
{% assign n_pi = 0 %}
{% for grant in site.data.grants %}{% if grant.name contains "[PI]" %}{% assign n_pi = n_pi | plus: 1 %}{% endif %}{% endfor %}

<section class="hl-hero" markdown="0">
  <div class="hl-hero-top">
    {% include highlights_hero_art.html %}
    <div class="hl-hero-text">
      <h1>Highlights</h1>
      <p>Awards, projects, key results and patents from my work on materials that absorb light and catalysts that make clean fuel.</p>
    </div>
  </div>
  <div class="hl-stats">
    <a class="hl-stat" href="#awards"><span class="hl-stat-value">{{ site.data.awards | size }}</span><span class="hl-stat-label">Awards and prizes</span><span class="hl-stat-sub">research and academic excellence</span></a>
    <a class="hl-stat" href="#projects"><span class="hl-stat-value">{{ site.data.grants | size }}</span><span class="hl-stat-label">Funded projects</span><span class="hl-stat-sub">{{ n_pi }} as principal investigator</span></a>
    <a class="hl-stat" href="#results"><span class="hl-stat-value">{{ n_articles }}</span><span class="hl-stat-label">Journal articles</span><span class="hl-stat-sub">{{ n_lead }} as lead author*, {{ site.data.scholar.citations }} citations</span></a>
    <a class="hl-stat" href="#patents"><span class="hl-stat-value">{{ n_patents }}</span><span class="hl-stat-label">Patents (Korea)</span><span class="hl-stat-sub">{{ n_granted }} granted, {{ n_pending }} applications</span></a>
  </div>
</section>
<p class="hl-note" markdown="0">* First, co-first or co-corresponding author. Citations from <a href="{{ site.data.scholar.profile }}" target="_blank">Google Scholar</a>, {{ site.data.scholar.updated }}.</p>

<h2 class="hl-heading" id="awards">Awards and prizes</h2>

{% comment %} The first (newest) award leads; the rest are listed beside it {% endcomment %}
<div class="hl-awards" markdown="0">
{% for award in site.data.awards %}
  {% assign a_date = award.name | split: ", " | first %}
  {% assign a_rest = award.name | remove_first: a_date | remove_first: ", " | strip %}
  {% assign a_title = a_rest | split: ", " | first %}
  {% assign a_org = a_rest | remove_first: a_title | remove_first: ", " %}
  {% if forloop.first %}
  <article class="hl-award-lead">
    <span class="hl-medal"><i class="fa fa-trophy"></i></span>
    <span class="hl-date">{{ a_date }}</span>
    <h3>{{ a_title }}</h3>
    <p>{{ a_org }}</p>
  </article>
  <ul class="hl-award-list">
  {% else %}
    <li><span class="hl-date">{{ a_date }}</span><div><h3>{{ a_title }}</h3>{% if a_org != "" %}<p>{{ a_org }}</p>{% endif %}</div></li>
  {% endif %}
  {% if forloop.last %}</ul>{% endif %}
{% endfor %}
</div>

<h2 class="hl-heading" id="projects">Research projects</h2>

{% comment %} The first project flagged highlight: true leads the group {% endcomment %}
<div class="hl-projects" markdown="0">
{% for grant in site.data.grants %}{% if grant.highlight %}
  {% assign g_date = grant.name | split: ", " | first %}
  {% assign g_role = grant.name | split: " [" | last | split: "]" | first | replace: "PI", "Principal investigator" %}
  {% assign g_rest = grant.name | remove_first: g_date | remove_first: ", " | split: " [" | first | strip %}
  {% assign g_title = g_rest | split: ", " | first %}
  {% assign g_org = g_rest | remove_first: g_title | remove_first: ", " %}
  <article class="hl-project">
    <span class="hl-icon"><i class="fa {{ grant.icon | default: 'fa-flask' }}"></i></span>
    <div class="hl-project-body">
      <span class="hl-date">{{ g_date | replace: "-", "–" }}</span>
      <h3>{{ g_title | split: " (" | first }}</h3>
      <p>{{ g_org | append: "#" | remove: ".#" | remove: "#" }}</p>
    </div>
    <span class="hl-role">{{ g_role }}</span>
  </article>
{% endif %}{% endfor %}
</div>

<h3 class="hl-subheading">Earlier projects and fellowships</h3>
<ul class="hl-earlier" markdown="0">
{% for grant in site.data.grants %}{% unless grant.highlight %}
  {% assign g_date = grant.name | split: ", " | first %}
  {% assign g_role = grant.name | split: " [" | last | split: "]" | first | replace: "PI", "Principal investigator" %}
  {% assign g_rest = grant.name | remove_first: g_date | remove_first: ", " | split: " [" | first | strip | append: "#" | remove: ".#" | remove: "#" %}
  {% assign g_title = g_rest | split: ", " | first %}
  {% assign g_org = g_rest | remove_first: g_title | remove_first: ", " %}
  <li><span class="hl-date">{{ g_date | replace: "-", "–" }}</span><div><b>{{ g_title }}</b>{% if g_org != "" %}<span>{{ g_org }}</span>{% endif %}</div><span class="hl-role">{{ g_role }}</span></li>
{% endunless %}{% endfor %}
</ul>

<h2 class="hl-heading" id="results">Key results</h2>

<div class="hl-results" markdown="0">
{% for h in site.data.highlights %}
<article class="hl-card">
  <div class="hl-figure">
    <span class="hl-value">{{ h.stat }}{% if h.stat_unit %} <span class="hl-unit">{{ h.stat_unit }}</span>{% endif %}</span>
    <span class="hl-label">{{ h.stat_label }}</span>
  </div>
  <div class="hl-body">
    <h3>{{ h.title }}</h3>
    <p>{{ h.summary }}</p>
    {% bibliography --query @*[key={{h.paper}}] %}
  </div>
</article>
{% endfor %}
</div>

<p class="hl-more" markdown="0"><a class="see-all" href="{{ site.url }}{{ site.baseurl }}/publications/">All publications <i class="fa fa-arrow-right"></i></a></p>

<h2 class="hl-heading" id="patents">Patents</h2>

<div class="jumbotron pub-section" style="--pub-start: {{ n_patents | plus: 1 }}" markdown="0">
  {% bibliography --query @misc %}
</div>
