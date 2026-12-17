---
layout: archive
title: "Publications"
description: "Research publications by Mahdi Sedaghat in cryptography, zero-knowledge proofs, post-quantum cryptography, and privacy-enhancing technologies."
permalink: /publications/
author_profile: true
---

{% if site.author.googlescholar %}
  <p class="wordwrap">You can also find my articles on <a href="{{ site.author.googlescholar }}" target="_blank" rel="noopener noreferrer">my Google Scholar profile</a> and <a href="{{ site.author.dblp }}" target="_blank" rel="noopener noreferrer">DBLP</a>.</p>
{% endif %}

{% include base_path %}

{% assign pub_topics = "Post-Quantum|Zero-Knowledge|Anonymous Credentials|Threshold Signatures|Access Control" | split: "|" %}
<div class="topic-filter" data-filter-target="#publications-list" role="group" aria-label="Filter publications by topic">
  <button type="button" class="filter-pill is-active" data-filter="all" aria-pressed="true">All <span class="filter-count">({{ site.publications.size }})</span></button>
  {% for topic in pub_topics %}
    {% assign topic_count = 0 %}
    {% for pub in site.publications %}
      {% if pub.topics contains topic %}
        {% assign topic_count = topic_count | plus: 1 %}
      {% endif %}
    {% endfor %}
    {% if topic_count > 0 %}
      <button type="button" class="filter-pill" data-filter="{{ topic }}" aria-pressed="false">{{ topic }} <span class="filter-count">({{ topic_count }})</span></button>
    {% endif %}
  {% endfor %}
</div>

<div id="publications-list">
{% for post in site.publications reversed %}
  {% include archive-single.html %}
{% endfor %}
</div>
