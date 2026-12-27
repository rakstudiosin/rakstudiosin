---
layout: default
title: Maternity, Newborn, Toddler & Family Photography in Madurai
description: Rak Studios in Annanagar, Madurai for maternity, newborn, toddler and family photography. Whitespace studio hire also available.
---
{% assign s = site.data.site %}
<section class="hero"><div class="hero-copy"><p class="eyebrow">{{ s.location }}</p><h1>{{ s.tagline }}</h1><p>{{ s.heroText }}</p><a class="btn" href="https://wa.me/{{ s.whatsapp }}?text=Hi%20Rak%20Studios%2C%20I%20would%20like%20to%20enquire%20about%20a%20shoot">WhatsApp enquiry</a> <a class="btn alt" href="{{ s.instagram }}">Instagram</a></div><div class="hero-photo">{% assign hero = site.data.gallery.photos[5] %}<img src="{{ hero.src | relative_url }}" alt="{{ hero.alt }}"></div></section>
<section class="trust">{% for t in s.trust %}<div><strong>{{ t.title }}</strong><span>{{ t.text }}</span></div>{% endfor %}</section>
<section id="services"><h2>Photography in Madurai</h2><div class="grid">{% for service in site.data.services.services %}<article><h3><a href="{{ service.url | relative_url }}">{{ service.title }}</a></h3><p>{{ service.text }}</p></article>{% endfor %}</div></section>
<section id="gallery"><h2>Gallery</h2><div class="filters"><button data-f="all">All</button><button data-f="maternity">Maternity</button><button data-f="newborn">Newborn</button><button data-f="toddler">Toddler</button><button data-f="family">Family</button></div><div id="photos" class="carousel">{% for photo in site.data.gallery.photos %}<article class="photo" data-category="{{ photo.category }}"><img src="{{ photo.src | relative_url }}" alt="{{ photo.alt }}" loading="lazy"></article>{% endfor %}</div></section>
<section id="pricing"><h2>Pricing</h2><div class="grid">{% for price in site.data.pricing.pricing %}{% unless price.url contains "whitespace" %}<a class="pricing-card" href="{{ price.url | relative_url }}" aria-label="View {{ price.title }} details"><article><h3>{{ price.title }}</h3><p>{{ price.text }}</p><p class="pricing-more">View details &rarr;</p></article></a>{% endunless %}{% endfor %}</div></section>

<section id="faq"><h2>FAQ</h2>{% for item in site.data.faq.faq %}<details><summary>{{ item.q }}</summary><p>{{ item.a }}</p></details>{% endfor %}</section>
<section><h2>How booking works</h2><article><p>1. WhatsApp your shoot type and preferred date<br>2. We confirm availability and package<br>3. Come relaxed — setups, guidance and gentle posing are handled</p></article></section><section id="enquire"><h2>Enquire gently</h2><form id="enquiry"><input required name="name" placeholder="Your name"><input required name="phone" placeholder="Phone / WhatsApp"><select name="type"><option>Maternity</option><option>Newborn</option><option>Toddler</option><option>Family</option><option>Whitespace hire</option></select><textarea name="msg" placeholder="Tell us a little"></textarea><button class="btn">Save enquiry & open WhatsApp</button></form></section>

