---
title: "Research"
description: "Research of Dr. Thuy-Kieu Truong: super-black and photothermal materials, electrocatalysts for hydrogen from seawater, and carbon nanotube sheets and yarns."
layout: gridlay
permalink: /research/
---

<h1 class="page-title">Research</h1>
<p class="page-lead">Three lines of work share one idea: control the structure at the nanoscale, then make it in a way that scales.</p>

{% for theme in site.data.research %}
{% capture n_papers %}{% bibliography_count --query @*[topic={{theme.id}}] %}{% endcapture %}
<section class="theme hx" id="{{ theme.id }}" markdown="0">
  <div class="theme-art">
    <div class="hx-poster is-{{ theme.ink }}">
      <img src="{{ site.baseurl }}/images/highlights/{{ theme.art }}.svg" alt="">
      <p class="hx-figure">
        <span class="hx-num">{{ theme.stat }}{% if theme.stat_unit %} <small>{{ theme.stat_unit }}</small>{% endif %}</span>
        <span class="hx-num-label">{{ theme.stat_label }}</span>
      </p>
    </div>
  </div>
  <div class="theme-text">
    <h2>{{ theme.title }}</h2>
    <p class="theme-summary">{{ theme.summary }}</p>
    <ul class="theme-work">
      {% for item in theme.work %}<li>{{ item.text }} <span>{% include paper_link.html paper=item.paper %}</span></li>{% endfor %}
    </ul>
    <p><a class="see-all" href="{{ site.baseurl }}/publications/?topic={{ theme.id }}">All {{ n_papers | strip }} publications on {{ theme.short }} <i class="fa fa-arrow-right"></i></a></p>
  </div>
</section>
{% endfor %}
