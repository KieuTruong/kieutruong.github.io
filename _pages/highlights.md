---
title: "Highlights"
layout: gridlay
sitemap: false
permalink: /highlights/
---

{% comment %}
  Order: key results by theme, projects, patents, awards, then everything on one timeline.
  Results come from _data/highlights.yml, projects from _data/grants.yml, awards from
  _data/awards.yml, and citations, patents and counts from assets/ref.bib.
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

{% include highlights_fonts.html %}

<div class="hx hx-page" markdown="0">

<h1 class="hx-title">Highlights</h1>
<p class="hx-intro">
  I design materials that absorb light, store energy and turn seawater into hydrogen.
  <span><a href="#results">{{ n_articles }} journal articles</a>, <a href="#projects">{{ site.data.grants | size }} funded projects</a>, <a href="#patents">{{ n_patents }} patent filings</a> and <a href="#awards">{{ site.data.awards | size }} awards</a> so far.</span>
</p>

{% include highlights_frieze.html %}

<div id="results" class="hx-anchor">
{% for group in site.data.highlights %}
<section class="hx-theme">
  <h2 class="hx-heading">{{ group.theme }}</h2>
  <p class="hx-sub">{{ group.intro }}</p>
  <div class="hx-results">
  {% for h in group.results %}
    {% capture cite %}{% bibliography --query @*[key={{h.paper}}] %}{% endcapture %}
    {% comment %} Journal, year, DOI and my role are read from the formatted citation {% endcomment %}
    {% assign journal = cite | split: "<i>" | slice: 1 | first | split: "</i>" | first %}
    {% assign year = cite | split: " (20" | slice: 1 | first | slice: 0, 2 | prepend: "20" %}
    {% assign doi = cite | split: 'href="https://doi.org/' | slice: 1 | first | split: '"' | first %}
    {% assign author1 = cite | split: 'class="pub-ref">' | slice: 1 | first | split: ", " | first %}
    {% assign role = "Co-author" %}
    {% if cite contains 'pub-role">Co-corresponding' %}{% assign role = "Co-corresponding author" %}
    {% elsif cite contains 'pub-role">Co-first' %}{% assign role = "Co-first author" %}
    {% elsif author1 contains 'class="me"' %}{% assign role = "First author" %}{% endif %}
    {% if h.video %}
    {% comment %} A result with an animation spans the row: the film on top, then the story, the number and the facts {% endcomment %}
    <article class="hx-result hx-feature" id="{{ h.paper }}-result">
      <figure class="hx-film">
        <video src="{{ site.baseurl }}/images/highlights/{{ h.video }}.mp4" poster="{{ site.baseurl }}/images/highlights/{{ h.video }}.jpg" muted loop playsinline controls preload="none" aria-label="Animation: {{ h.caption | strip_html }}"></video>
        <figcaption>{{ h.caption }}</figcaption>
      </figure>
      <div class="hx-feature-text">
        <div class="hx-feature-head">
          <span class="hx-badge">{{ h.badge }}</span>
          <h3>{{ h.title }}</h3>
          <p class="hx-story">{{ h.summary }}</p>
          <p class="hx-meta"><a href="https://doi.org/{{ doi }}" target="_blank">{{ journal }}</a>, {{ year }}<br>{{ role }}</p>
        </div>
        <p class="hx-feature-num"><span class="hx-num">{{ h.stat }}</span><span class="hx-num-label">{{ h.stat_label }}</span></p>
        <ul class="hx-facts">{% for f in h.facts %}<li>{{ f }}</li>{% endfor %}</ul>
      </div>
    </article>
    {% else %}
    <article class="hx-result" id="{{ h.paper }}-result">
      <a class="hx-poster is-{{ h.ink }}" href="https://doi.org/{{ doi }}" target="_blank" aria-label="Read the paper: {{ h.title }}">
        <img src="{{ site.baseurl }}/images/highlights/{{ h.art }}.svg" alt="" loading="lazy">
        <span class="hx-figure">
          <span class="hx-num">{{ h.stat }}{% if h.stat_unit %} <small>{{ h.stat_unit }}</small>{% endif %}</span>
          <span class="hx-num-label">{{ h.stat_label }}</span>
        </span>
      </a>
      <h3>{{ h.title }}</h3>
      <p class="hx-story">{{ h.summary }}</p>
      <p class="hx-meta"><a href="https://doi.org/{{ doi }}" target="_blank">{{ journal }}</a>, {{ year }}<br>{{ role }}</p>
    </article>
    {% endif %}
  {% endfor %}
  </div>
</section>
{% endfor %}
</div>
<p class="hx-more"><a href="{{ site.baseurl }}/publications/">All {{ n_articles }} articles</a>, {{ n_lead }} of them as first, co-first or co-corresponding author, with {{ site.data.scholar.citations }} citations on <a href="{{ site.data.scholar.profile }}" target="_blank">Google Scholar</a>.</p>

<h2 class="hx-heading" id="projects">Funded projects</h2>
{% assign current = site.data.grants | where: "highlight", true %}
<div class="hx-projects">
{% for grant in current %}
  {% assign g_date = grant.name | split: ", " | first %}
  {% assign g_role = grant.name | split: " [" | last | split: "]" | first | replace: "PI", "Principal investigator" %}
  {% assign g_rest = grant.name | remove_first: g_date | remove_first: ", " | split: " [" | first | strip | append: "#" | remove: ".#" | remove: "#" %}
  {% assign g_title = g_rest | split: ", " | first %}
  {% assign g_org = g_rest | remove_first: g_title | remove_first: ", " %}
  <article class="hx-tile">
    <h3>{{ g_title | split: " (" | first }}</h3>
    <p><b>{{ g_role }}</b>, {{ g_date | replace: "-", "–" }}<br>{{ g_org }}</p>
  </article>
{% endfor %}
</div>
{% assign n_earlier = site.data.grants | size | minus: current.size %}
<p class="hx-more">{{ n_earlier }} earlier grants and fellowships are on the <a href="#timeline">timeline</a>.</p>

<h2 class="hx-heading" id="patents">Patents</h2>
{% capture pats %}{% bibliography --query @misc %}{% endcapture %}
{% assign pats = pats | split: 'class="pub-ref">' %}
<div class="hx-patents">
{% comment %} Granted patents first, then applications {% endcomment %}
{% assign passes = "granted,applied" | split: "," %}
{% for pass in passes %}{% for p in pats offset: 1 %}
  {% assign state = "granted" %}{% if p contains "Patent Application" %}{% assign state = "applied" %}{% endif %}
  {% if state == pass %}
  {% assign p_title = p | split: "<i>" | slice: 1 | first | split: "</i>" | first %}
  {% assign p_year = p | split: " (20" | slice: 1 | first | slice: 0, 2 | prepend: "20" %}
  {% assign p_no = p | split: " No. " | slice: 1 | first | split: "</span>" | first | strip | append: "#" | remove: ".#" | remove: "#" %}
  <article class="hx-patent is-{{ state }}">
    <b>{% if state == "granted" %}Granted{% else %}Application{% endif %}, {{ p_year }}</b>
    <h3>{{ p_title }}</h3>
    <p>Korea, No. {{ p_no }}</p>
  </article>
  {% endif %}
{% endfor %}{% endfor %}
</div>

<h2 class="hx-heading" id="awards">Awards</h2>
{% assign career = site.data.awards | where: "career", true %}
{% assign student = site.data.awards | where_exp: "a", "a.career != true" %}
<div class="hx-awards">
{% for award in career %}
  {% assign a_date = award.name | split: ", " | first %}
  {% assign a_rest = award.name | remove_first: a_date | remove_first: ", " | strip %}
  {% assign a_title = a_rest | split: ", " | first %}
  {% assign a_org = a_rest | remove_first: a_title | remove_first: ", " %}
  {% if forloop.first %}
  <article class="hx-award-lead">
    {% if award.image %}<a class="hx-award-photo" href="{{ site.baseurl }}/images/{{ award.image }}" target="_blank"><img src="{{ site.baseurl }}/images/{{ award.image }}" alt="{{ a_title }}, {{ a_org }}" loading="lazy"></a>{% endif %}
    <div>
      <span class="hx-year">{{ a_date }}</span>
      <h3>{{ a_title }}</h3>
      <p>{{ a_org }}</p>
      {% if award.note %}<p class="hx-award-note">{{ award.note }}</p>{% endif %}
    </div>
  </article>
  <div class="hx-award-lists">
    <div>
      <h3>Research</h3>
      <ul>
  {% else %}
        <li><b>{{ a_date }}</b><span>{{ a_title }}<small>{{ a_org }}</small></span></li>
  {% endif %}
{% endfor %}
      </ul>
    </div>
    <div>
      <h3>As a student</h3>
      <ul>
      {% for award in student %}
        {% assign a_date = award.name | split: ", " | first %}
        {% assign a_title = award.name | remove_first: a_date | remove_first: ", " | strip | split: ", " | first %}
        <li><b>{{ a_date }}</b><span>{{ a_title }}</span></li>
      {% endfor %}
      </ul>
    </div>
  </div>
</div>

<h2 class="hx-heading" id="timeline">The path so far</h2>
<p class="hx-sub">Every award, project and article by year. Point at or tap a mark for details.</p>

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

</div>

<script>
(function () {
  var films = document.querySelectorAll('.hx-film video');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  if (still || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { if (!v.dataset.paused) v.play().catch(function () {}); }
      else if (!v.paused) { v.dataset.auto = '1'; v.pause(); }
    });
  }, { threshold: .5 });
  films.forEach(function (v) {
    // A reader who pauses it keeps it paused
    v.addEventListener('pause', function () { if (v.dataset.auto) { delete v.dataset.auto; } else { v.dataset.paused = '1'; } });
    v.addEventListener('play', function () { delete v.dataset.paused; });
    io.observe(v);
  });
})();
</script>
