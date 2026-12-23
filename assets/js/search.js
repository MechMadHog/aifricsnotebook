'use strict';
const entries = JSON.parse(document.getElementById('search-data').textContent);
const form = document.getElementById('search-form');
const input = document.getElementById('query');
const results = document.getElementById('search-results');
const status = document.getElementById('search-status');
function search() {
  const query = input.value.trim().toLowerCase();
  results.replaceChildren();
  if (!query) { status.textContent = 'Enter a search term.'; return; }
  const matches = entries.filter(e => query.split(/\s+/).every(word => (e.title+' '+e.body).toLowerCase().includes(word)));
  status.textContent = `${matches.length} result${matches.length === 1 ? '' : 's'}`;
  for (const entry of matches) {
    const article = document.createElement('article'); article.className = 'journal-card';
    const heading = document.createElement('h2'); const link = document.createElement('a');
    link.href = entry.url; link.textContent = entry.title; heading.append(link);
    const p = document.createElement('p'); p.textContent = entry.body.slice(0, 180);
    article.append(heading,p); results.append(article);
  }
}
form.addEventListener('submit', e => {e.preventDefault(); search();});
