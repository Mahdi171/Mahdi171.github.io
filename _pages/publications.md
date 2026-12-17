---
layout: archive
title: "Publications"
description: "Research publications by Mahdi Sedaghat in cryptography, zero-knowledge proofs, post-quantum cryptography, and privacy-enhancing technologies."
permalink: /publications/
author_profile: true
---

{% if site.author.googlescholar %}
  <p class="wordwrap">You can also find my articles on <a href="{{ site.author.googlescholar }}" target="_blank" rel="noopener noreferrer">my Google Scholar profile</a>.</p>
{% endif %}

{% include base_path %}

{% for post in site.publications reversed %}
  {% include archive-single.html %}
{% endfor %}
