---
layout: default
title: Maternity, Newborn, Toddler & Family Photography in Madurai
description: Rak Studios in Annanagar, Madurai for maternity, newborn, toddler and family photography. Whitespace studio hire also available.
---

<section class="hero"><div class="hero-copy"><p class="eyebrow">Annanagar, Madurai</p><h1>the urge to capture</h1><p>Maternity, newborn, toddler and family photography — soft, emotional and personal.</p><a class="btn" href="https://wa.me/919791747531?text=Hi%20Rak%20Studios%2C%20I%20would%20like%20to%20enquire%20about%20a%20shoot">WhatsApp enquiry</a> <a class="btn alt" href="https://www.instagram.com/rakstudios.in/">Instagram</a></div><div class="hero-photo">{% assign hero = site.data.gallery[5] %}<img src="{{ hero.src }}" alt="{{ hero.alt }}"></div></section>

<section class="trust"><div><strong>Annanagar, Madurai</strong><span>Appointment-only studio</span></div><div><strong>Maternity · Newborn · Toddler · Family</strong><span>All four, not baby-only</span></div><div><strong>Weekday shoots too</strong><span>By appointment</span></div></section><section id="services"><h2>Photography in Madurai</h2><div class="grid">
<article><h3>Maternity Photography Madurai</h3><p>Best around 28–32 weeks. Gowns, makeup and hair options available.</p></article>
<article><h3>Newborn Photography Madurai</h3><p>Gentle setups for babies 7–30 days old, with timeless portraits.</p></article>
<article><h3>Toddler Photography Madurai</h3><p>Sitter and toddler sessions from 4 months, playful and patient.</p></article>
<article><h3>Family Photography Madurai</h3><p>Lifestyle family portraits that feel like your own story.</p></article></div></section>

<section id="gallery"><h2>Gallery</h2><div class="filters"><button data-f="all">All</button><button data-f="maternity">Maternity</button><button data-f="newborn">Newborn</button><button data-f="toddler">Toddler</button><button data-f="family">Family</button><button data-f="whitespace">Whitespace</button></div>
<div id="photos" class="grid">
{% for photo in site.data.gallery %}<article class="photo" data-category="{{ photo.category }}"><img src="{{ photo.src }}" alt="{{ photo.alt }}" loading="lazy"><h3>{{ photo.caption }}</h3><p>{{ photo.category }}</p></article>{% endfor %}
</div><p class="note">More photos can be added in Studio Manager / _data/gallery.json.</p></section>

<section id="pricing"><h2>Pricing</h2><div class="grid">
<article><h3>Maternity</h3><p>Basic ₹9,000 · Standard ₹13,000<br>Extra hour ₹1,500 · Gown rental ₹2,000</p></article>
<article><h3>Newborn</h3><p>Basic ₹12,000 · Premium ₹14,000</p></article>
<article><h3>Sitter / Toddler</h3><p>Basic ₹8,000 · Premium ₹12,000</p></article>
<article><h3>Family</h3><p>₹8,000 · 1 lifestyle setup · 10+ images · 1.5 hours</p></article></div>
<div class="card"><h3>Price estimator</h3><label>Package <select id="pkg"><option value="9000">Maternity Basic ₹9,000</option><option value="13000">Maternity Standard ₹13,000</option><option value="12000">Newborn Basic ₹12,000</option><option value="14000">Newborn Premium ₹14,000</option><option value="8000">Toddler Basic / Family ₹8,000</option><option value="12000">Toddler Premium ₹12,000</option></select></label><label>Extra hours <input id="hours" type="number" min="0" value="0"></label><label><input id="gown" type="checkbox"> Add gown rental ₹2,000</label><p><strong>Estimate: <span id="total">₹9,000</span></strong></p></div>
<div class="card"><h3>Timing helper</h3><label>Due date <input id="due" type="date"></label><button id="calcDue">Check maternity window</button><p id="dueOut"></p></div></section>

<section id="whitespace"><h2>Whitespace Studio Hire</h2><p>All-white creative studio in Madurai, 2nd floor with lift access, natural light, AC, makeup room, Godox AD400 Pro, VL300, backdrops and Wi-Fi.</p><p><strong>₹1,500/hour · minimum 2 hours</strong></p></section>

<section id="faq"><h2>FAQ</h2><details><summary>When should I book maternity?</summary><p>Around 28–32 weeks is ideal for most mothers.</p></details><details><summary>When is newborn best?</summary><p>7–30 days old, as listed in our packages.</p></details><details><summary>Do you take weekday shoots?</summary><p>Yes, weekday shoots are taken too, by appointment.</p></details></section>

<section><h2>Enquire gently</h2><form id="enquiry"><input required name="name" placeholder="Your name"><input required name="phone" placeholder="Phone / WhatsApp"><select name="type"><option>Maternity</option><option>Newborn</option><option>Toddler</option><option>Family</option><option>Whitespace hire</option></select><textarea name="msg" placeholder="Tell us a little"></textarea><button class="btn">Save enquiry & open WhatsApp</button></form></section>
