---
layout: default
title: Maternity Photography in Madurai
description: Soft maternity portraits in Annanagar, Madurai. Best around 28–32 weeks.
---
<section class="hero"><div class="hero-copy"><p class="eyebrow">Rak Studios · Annanagar, Madurai</p><h1>Maternity Photography in Madurai</h1><p>Soft maternity portraits in Annanagar, Madurai. Best around 28–32 weeks.</p><a class="btn" href="https://wa.me/919791747531">WhatsApp enquiry</a></div></section>
{% assign price = site.data.pricing.pricing | where: "url", "/maternity-photography-madurai/" | first %}<section><h2>Investment</h2><article><ul class="pricing-list">{% assign lines = price.text | split: "<br>" %}{% for line in lines %}<li>{{ line }}</li>{% endfor %}</ul></article></section>
<section><h2>Maternity Gowns</h2><article><p>Gown rental available (see Investment above) — ask on WhatsApp for current gown options and sizes.</p></article></section>
<section><h2>Gallery</h2><div class="carousel">{% for photo in site.data.gallery.photos %}{% if photo.category == "maternity" %}<article class="photo"><img src="{{ photo.src | relative_url }}" alt="{{ photo.alt }}" loading="lazy"></article>{% endif %}{% endfor %}</div></section>
<section><div class="card"><h2>Timing helper</h2><p>Best around 28–32 weeks. Enter your due date to see your suggested maternity shoot window.</p><label>Due date <input id="due" type="date"></label><button id="calcDue" class="btn">Check maternity window</button><p id="dueOut"></p></div></section>
