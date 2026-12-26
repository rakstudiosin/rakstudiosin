---
layout: default
title: Newborn Photography in Madurai
description: Gentle newborn photography in Annanagar, Madurai for babies 7–30 days old.
---
<section class="hero"><div class="hero-copy"><p class="eyebrow">Rak Studios · Annanagar, Madurai</p><h1>Newborn Photography in Madurai</h1><p>Gentle newborn photography in Annanagar, Madurai for babies 7–30 days old.</p><a class="btn" href="https://wa.me/919791747531">WhatsApp enquiry</a></div></section>
<section><h2>Packages</h2><article><p><strong>Basic ₹12,000</strong> — 2 creative setups + timeless portraits, 15 processed images, 1.5 hours<br><strong>Premium ₹14,000</strong> — 3 creative setups + timeless portraits, 20+ processed images, 3 hours</p></article></section>
<section><h2>Gallery</h2><div class="carousel">{% for photo in site.data.gallery.photos %}{% if photo.category == "newborn" %}<article class="photo"><img src="{{ photo.src | prepend: '/' | relative_url }}" alt="{{ photo.alt }}" loading="lazy"></article>{% endif %}{% endfor %}</div></section>
