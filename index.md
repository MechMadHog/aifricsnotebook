---
layout: default
title: Home
---
<section class="welcome">
<p class="eyebrow">A little corner of the world</p>
<h1>Every story begins with a blank page.</h1>
<p>A place for stories, ideas and all the things that inspire you.</p>
</section>
<div class="feature-grid">
<a class="feature" href="{{ '/journal/' | relative_url }}"><img src="{{ '/assets/images/writing.webp' | relative_url }}" alt="Books beside a glowing lantern"><div><h2>📖 The Blog</h2><p>Stories, drafts and ideas.</p></div></a>
<a class="feature" href="{{ '/resources/' | relative_url }}"><img src="{{ '/assets/images/inspiration.webp' | relative_url }}" alt="A peaceful sunset over hills"><div><h2>💻 Resources</h2><p>Get to know your new MacBook.</p></div></a>
<a class="feature" href="{{ '/resources/#writing' | relative_url }}"><img src="{{ '/assets/images/creativity.webp' | relative_url }}" alt="Watercolour paints and brushes"><div><h2>✍️ The Writing Desk</h2><p>Tools for your imagination.</p></div></a>
</div>
<section class="note"><p class="eyebrow">Christmas 2026</p><h2>Happy Christmas, Aifric!</h2><p>Welcome to your own little corner of the internet. This is a place for your imagination to grow, and you can make it whatever you want it to be.</p><p class="signature">Michael</p></section>
<section class="latest"><h2>From the notebook</h2>{% for post in site.posts limit: 3 %}{% include post_card.html post=post %}{% endfor %}</section>
