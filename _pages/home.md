---
title: "Home"
layout: homelay
permalink: /
statement: >-
  I design materials that <a href="/research/#light">absorb light</a>,
  <a href="/research/#carbon">store energy</a> and
  <a href="/research/#catalysis">turn seawater into hydrogen</a>.
# Three papers shown below the introduction: key in assets/ref.bib and one line on why it matters
selected:
  - paper: truong2026superblack
    title: A design framework for <span class='nb'>super-black</span> coatings on aluminum
    note: "Review: how structure, fabrication route and optical performance are connected."
  - paper: truong2026
    title: Turning nitrite pollution into ammonia
    note: Paired cobalt and ruthenium atoms on carbon nanofibers share the work.
  - paper: truong2024super
    title: Super-black, grown directly on aluminum
    note: Nickel already in the anodized surface grows the nanofibers, so no extra catalyst is needed.
---
<section class="home-block" markdown="0">
<h2 class="section-title">About me</h2>
<p>I am a materials scientist at the <a href="https://vinuni.edu.vn/" target="_blank">VinUniversity</a> Center for Materials Innovation and Technology in Hanoi. I work from mechanism to scalable synthesis, so that carbon nanostructures and electrocatalysts end up as practical, durable technology.</p>
<p>I earned my Ph.D. in Energy Science at Sungkyunkwan University, was a tenured researcher at the Vietnam Academy of Science and Technology, and did postdoctoral research at Hanbat National University.</p>
<p><a class="see-all" href="{{ site.baseurl }}/about/">Education, experience and awards <i class="fa fa-arrow-right"></i></a></p>
</section>

<section class="home-block" markdown="0">
<h2 class="section-title">Selected papers</h2>
<ul class="picks">
{% for s in page.selected %}
  <li>{% include selected_paper.html paper=s.paper title=s.title note=s.note %}</li>
{% endfor %}
</ul>
<p><a class="see-all" href="{{ site.baseurl }}/publications/">All publications <i class="fa fa-arrow-right"></i></a></p>
</section>

<section class="home-block" markdown="0">
{% include scholar_stats.html compact=true %}
</section>
