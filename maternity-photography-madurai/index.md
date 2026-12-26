---
layout: default
title: Maternity Photography in Madurai
description: Soft maternity portraits in Annanagar, Madurai. Best around 28–32 weeks.
---
<section class="hero"><div class="hero-copy"><p class="eyebrow">Rak Studios · Annanagar, Madurai</p><h1>Maternity Photography in Madurai</h1><p>Soft maternity portraits in Annanagar, Madurai. Best around 28–32 weeks.</p><a class="btn" href="https://wa.me/919791747531">WhatsApp enquiry</a></div></section>
<section><h2>Packages</h2><article><p><strong>Basic ₹9,000</strong> — your own makeup, 1 outfit, 10+ processed images, 1 hour<br><strong>Standard ₹13,000</strong> — 1–2 outfits, makeup + hair, 15+ images, 2.5 hours<br>Extra hour ₹1,500 · Gown rental ₹2,000</p></article></section>
<section><h2>Maternity Gowns</h2><article><p>Gown rental <strong>₹2,000</strong> — ask on WhatsApp for current gown options and sizes.</p></article></section>
<section><h2>Gallery</h2><div class="carousel">{% for photo in site.data.gallery.photos %}{% if photo.category == "maternity" %}<article class="photo"><img src="{{ photo.src | prepend: '/' | relative_url }}" alt="{{ photo.alt }}" loading="lazy"></article>{% endif %}{% endfor %}</div></section>
