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

{% comment %} Timeline range: widen these two years when needed {% endcomment %}
{% assign y0 = 2005 %}
{% assign y1 = 2028 %}
{% assign n_years = y1 | minus: y0 | plus: 1 %}

<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..800&display=swap">

<div class="hx" markdown="0">

<h1 class="hx-title">Highlights</h1>
<p class="hx-intro">
  <a href="#awards">{{ site.data.awards | size }} awards</a>, <a href="#projects">{{ site.data.grants | size }} funded projects</a>,
  <a href="#results">{{ n_articles }} journal articles</a> and <a href="#patents">{{ n_patents }} patent filings</a>, on materials that absorb light, store energy and turn seawater into hydrogen.
</p>

<nav class="hx-frieze" aria-label="Key results">
{% for h in site.data.highlights %}<a href="#{{ h.paper }}-result" title="{{ h.title }}"><img src="{{ site.baseurl }}/images/highlights/{{ h.art }}.svg" alt="{{ h.title }}"></a>{% endfor %}
</nav>

<h2 class="hx-heading" id="timeline">The path so far</h2>
<p class="hx-sub">Awards, funded projects and journal articles by year. Point at or tap any mark for details.</p>

<div class="hx-chart" style="--hx-n: {{ n_years }}">
  <div class="hx-row is-awards">
    <span class="hx-row-name">Awards</span>
    {% assign seen = "" %}
    {% for award in site.data.awards %}
      {% assign ay = award.name | split: ", " | first | strip %}
      {% unless seen contains ay %}
        {% assign seen = seen | append: ay | append: " " %}
        {% assign col = ay | minus: y0 | plus: 1 %}
        {% assign dots = "" %}{% assign tip = "" %}
        {% for a in site.data.awards %}{% assign y = a.name | split: ", " | first | strip %}{% if y == ay %}
          {% assign t = a.name | split: ", " %}
          {% assign dots = dots | append: "<i></i>" %}
          {% if tip != "" %}{% assign tip = tip | append: "; " %}{% endif %}{% assign tip = tip | append: t[1] %}
        {% endif %}{% endfor %}
        <span class="hx-dots{% if col < 8 %} is-early{% endif %}" style="grid-column: {{ col }}" tabindex="0" data-tip="{{ ay }}: {{ tip | strip | escape }}">{{ dots }}</span>
      {% endunless %}
    {% endfor %}
  </div>

  {% assign rows = site.data.grants | group_by: "short" %}
  {% for row in rows %}
  {% assign label_end = n_years %}
  {% for g in row.items %}{% assign s = g.name | split: ", " | first | slice: 0, 4 | minus: y0 | plus: 1 %}{% if s < label_end %}{% assign label_end = s %}{% endif %}{% endfor %}
  <div class="hx-row">
    <span class="hx-row-label" style="grid-column: 1 / {{ label_end }}">{{ row.name }}</span>
    {% for g in row.items %}
      {% assign d = g.name | split: ", " | first | strip %}
      {% assign from = d | slice: 0, 4 | minus: y0 | plus: 1 %}
      {% assign to = d | slice: -4, 4 | minus: y0 | plus: 2 %}
      {% assign t = g.name | split: ", " %}
      <span class="hx-bar is-late{% unless g.name contains '[PI]' %} is-member{% endunless %}" style="grid-column: {{ from }} / {{ to }}" tabindex="0" data-tip="{{ d | replace: '-', '–' }}: {{ t[1] | split: ' (' | first | split: '. [' | first | escape }}, {% if g.name contains '[PI]' %}principal investigator{% else %}researcher{% endif %}"></span>
    {% endfor %}
  </div>
  {% endfor %}

  {% assign peak = 1 %}{% assign counts = "" %}
  {% for year in (y0..y1) %}
    {% capture c %}{% bibliography_count --query @article[year={{year}}] %}{% endcapture %}
    {% assign c = c | strip | plus: 0 %}
    {% if c > peak %}{% assign peak = c %}{% endif %}
    {% assign counts = counts | append: c | append: "," %}
  {% endfor %}
  {% assign counts = counts | split: "," %}
  <div class="hx-row is-papers">
    <span class="hx-row-name">Journal articles</span>
    {% for c in counts %}
      {% assign n = c | plus: 0 %}
      {% if n > 0 %}
      <span class="hx-col{% if forloop.index > 17 %} is-late{% endif %}" style="grid-column: {{ forloop.index }}; height: {{ n | times: 100 | divided_by: peak }}px" tabindex="0" data-tip="{{ forloop.index0 | plus: y0 }}: {{ n }} article{% if n != 1 %}s{% endif %}">{% if n == peak %}<b>{{ n }}</b>{% endif %}</span>
      {% endif %}
    {% endfor %}
  </div>
  <div class="hx-years" aria-hidden="true">
    {% for year in (y0..y1) %}{% assign m = year | modulo: 5 %}{% if m == 0 %}<span style="grid-column: {{ year | minus: y0 | plus: 1 }}">{{ year }}</span>{% endif %}{% endfor %}
  </div>
  <div class="hx-key"><span><i></i> Principal investigator</span><span><i class="is-member"></i> Researcher</span></div>
</div>

<h2 class="hx-heading" id="awards">Awards and prizes</h2>
<ul class="hx-awards">
{% for award in site.data.awards %}
  {% assign a_date = award.name | split: ", " | first %}
  {% assign a_rest = award.name | remove_first: a_date | remove_first: ", " | strip %}
  {% assign a_title = a_rest | split: ", " | first %}
  {% assign a_org = a_rest | remove_first: a_title | remove_first: ", " %}
  <li><span class="hx-year">{{ a_date }}</span><h3>{{ a_title }}</h3>{% if a_org != "" %}<p>{{ a_org }}</p>{% endif %}</li>
{% endfor %}
</ul>

<h2 class="hx-heading" id="projects">Research projects</h2>
{% assign current = site.data.grants | where: "highlight", true %}
{% assign earlier = site.data.grants | where_exp: "g", "g.highlight != true" %}
{% assign ordered = current | concat: earlier %}
{% for grant in ordered %}
  {% assign g_date = grant.name | split: ", " | first %}
  {% assign g_role = grant.name | split: " [" | last | split: "]" | first | replace: "PI", "Principal investigator" %}
  {% assign g_rest = grant.name | remove_first: g_date | remove_first: ", " | split: " [" | first | strip | append: "#" | remove: ".#" | remove: "#" %}
  {% assign g_title = g_rest | split: ", " | first %}
  {% assign g_org = g_rest | remove_first: g_title | remove_first: ", " %}
  {% assign g_title = g_title | split: " (" | first %}
  {% if forloop.first %}
<article class="hx-lead">
  <h3>{{ g_title }}</h3>
  <dl>
    <div><dt>{{ g_date | replace: "-", "–" }}</dt><dd>{{ g_role }}</dd></div>
    <div><dt>Funded by</dt><dd>{{ g_org }}</dd></div>
  </dl>
</article>
<ul class="hx-projects">
  {% else %}
  <li><span class="hx-when">{{ g_date | replace: "-", "–" }}</span><div><h3>{{ g_title }}</h3>{% if g_org != "" %}<p>{{ g_org }}</p>{% endif %}</div><span class="hx-role">{{ g_role }}</span></li>
  {% endif %}
{% endfor %}
</ul>

<h2 class="hx-heading" id="results">Key results</h2>
<div class="hx-results">
{% for h in site.data.highlights %}
  {% capture cite %}{% bibliography --query @*[key={{h.paper}}] %}{% endcapture %}
  {% comment %} Journal, year and my role are read from the formatted citation {% endcomment %}
  {% assign journal = cite | split: "<i>" | slice: 1 | first | split: "</i>" | first %}
  {% assign year = cite | split: " (20" | slice: 1 | first | slice: 0, 2 | prepend: "20" %}
  {% assign author1 = cite | split: 'class="pub-ref">' | slice: 1 | first | split: ", " | first %}
  {% assign role = "Co-author" %}
  {% if cite contains 'pub-role">Co-corresponding' %}{% assign role = "Co-corresponding author" %}
  {% elsif cite contains 'pub-role">Co-first' %}{% assign role = "Co-first author" %}
  {% elsif author1 contains 'class="me"' %}{% assign role = "First author" %}{% endif %}
  <article class="hx-result" id="{{ h.paper }}-result">
    <div class="hx-poster is-{{ h.ink }}">
      <img src="{{ site.baseurl }}/images/highlights/{{ h.art }}.svg" alt="" loading="lazy">
      <div class="hx-figure">
        <span class="hx-num">{{ h.stat }}{% if h.stat_unit %} <small>{{ h.stat_unit }}</small>{% endif %}</span>
        <span class="hx-num-label">{{ h.stat_label }}</span>
      </div>
    </div>
    <div>
      <h3>{{ h.title }}</h3>
      <p class="hx-story">{{ h.summary }}</p>
      <p class="hx-meta"><b>{{ journal }}</b>, {{ year }}<br>{{ role }}</p>
      <details class="hx-cite"><summary>Full citation</summary>{{ cite }}</details>
    </div>
  </article>
{% endfor %}
</div>
<p class="hx-more"><a href="{{ site.url }}{{ site.baseurl }}/publications/">See all publications</a></p>

<h2 class="hx-heading" id="patents">Patents</h2>
<div class="hx-patents">
{% bibliography --query @misc %}
</div>

<p class="hx-note">Patents: {{ n_granted }} granted and {{ n_pending }} applications, all in Korea. {{ n_lead }} of the {{ n_articles }} journal articles are as first, co-first or co-corresponding author. <a href="{{ site.data.scholar.profile }}" target="_blank">Google Scholar</a> lists {{ site.data.scholar.citations }} citations ({{ site.data.scholar.updated }}).</p>

</div>
