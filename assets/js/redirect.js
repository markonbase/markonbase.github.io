/* Preserve old project links, including their query strings and fragments. */
const target = document.querySelector('link[rel="canonical"]');
if (target) {
  const url = new URL(target.getAttribute('href'), window.location.href);
  url.search = window.location.search;
  url.hash = window.location.hash;
  window.location.replace(url.href);
}
