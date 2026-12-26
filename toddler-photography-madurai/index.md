---
layout: default
title: Toddler Photography in Madurai
description: Playful sitter and toddler photography in Madurai from 4 months.
---
<section class="hero"><div class="hero-copy"><p class="eyebrow">Rak Studios · Annanagar, Madurai</p><h1>Toddler Photography in Madurai</h1><p>Playful sitter and toddler photography in Madurai from 4 months.</p><a class="btn" href="https://wa.me/919791747531">WhatsApp enquiry</a></div></section>
<section><h2>Packages</h2><article><p><strong>Basic ₹8,000</strong> — 1 creative setup + timeless portraits, 15 images, 1.5 hours<br><strong>Premium ₹12,000</strong> — 2 setups + timeless portraits, 20+ images, 3 hours<br>Premium not recommended if baby cannot sit unassisted</p></article></section>
<section><h2>Gallery</h2><div class="carousel">{% for photo in site.data.gallery.photos %}{% if photo.category == "toddler" %}<article class="photo"><img src="{{ photo.src | prepend: '/' | relative_url }}" alt="{{ photo.alt }}" loading="lazy"></article>{% endif %}{% endfor %}</div></section>
