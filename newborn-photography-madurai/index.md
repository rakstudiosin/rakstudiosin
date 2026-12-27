---
layout: default
title: Newborn Photography in Madurai
description: Gentle newborn photography in Annanagar, Madurai for babies 7–30 days old.
---
<section class="hero"><div class="hero-copy"><p class="eyebrow">Rak Studios · Annanagar, Madurai</p><h1>Newborn Photography in Madurai</h1><p>Gentle newborn photography in Annanagar, Madurai for babies 7–30 days old.</p><a class="btn" href="https://wa.me/919791747531">WhatsApp enquiry</a></div></section>
{% assign price = site.data.pricing.pricing | where: "url", "/newborn-photography-madurai/" | first %}<section><h2>Investment</h2><article><ul class="pricing-list">{% assign lines = price.text | split: "<br>" %}{% for line in lines %}<li>{{ line }}</li>{% endfor %}</ul></article></section>
<section><h2>Gallery</h2><div class="carousel">{% for photo in site.data.gallery.photos %}{% if photo.category == "newborn" %}<article class="photo"><img src="{{ photo.src | relative_url }}" alt="{{ photo.alt }}" loading="lazy"></article>{% endif %}{% endfor %}</div></section>
