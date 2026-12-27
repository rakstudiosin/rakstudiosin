---
layout: default
title: Family Photography in Madurai
description: Lifestyle family photography in Annanagar, Madurai.
---
<section class="hero"><div class="hero-copy"><p class="eyebrow">Rak Studios · Annanagar, Madurai</p><h1>Family Photography in Madurai</h1><p>Lifestyle family photography in Annanagar, Madurai.</p><a class="btn" href="https://wa.me/919791747531">WhatsApp enquiry</a></div></section>
{% assign price = site.data.pricing.pricing | where: "url", "/family-photography-madurai/" | first %}<section><h2>Investment</h2><article><ul class="pricing-list">{% assign lines = price.text | split: "<br>" %}{% for line in lines %}<li>{{ line }}</li>{% endfor %}</ul></article></section>
<section><h2>Gallery</h2><div class="carousel">{% for photo in site.data.gallery.photos %}{% if photo.category == "family" %}<article class="photo"><img src="{{ photo.src | relative_url }}" alt="{{ photo.alt }}" loading="lazy"></article>{% endif %}{% endfor %}</div></section>
