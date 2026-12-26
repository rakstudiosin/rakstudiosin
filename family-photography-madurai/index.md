---
layout: default
title: Family Photography in Madurai
description: Lifestyle family photography in Annanagar, Madurai.
---
<section class="hero"><div class="hero-copy"><p class="eyebrow">Rak Studios · Annanagar, Madurai</p><h1>Family Photography in Madurai</h1><p>Lifestyle family photography in Annanagar, Madurai.</p><a class="btn" href="https://wa.me/919791747531">WhatsApp enquiry</a></div></section>
<section><h2>Packages</h2><article><p><strong>₹8,000</strong> — 1 lifestyle setup, 10+ processed images, 1.5 hours</p></article></section>
<section><h2>Gallery</h2><div class="carousel">{% for photo in site.data.gallery.photos %}{% if photo.category == "family" %}<article class="photo"><img src="{{ photo.src | prepend: '/' | relative_url }}" alt="{{ photo.alt }}" loading="lazy"></article>{% endif %}{% endfor %}</div></section>
