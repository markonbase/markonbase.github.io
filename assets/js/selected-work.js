// Choose a project independently on each page load. Without JS, the first item remains visible.
(() => {
  const list = document.getElementById('selected-work');
  if (!list) return;
  const entries = Array.from(list.children);
  if (!entries.length) return;
  const selected = Math.floor(Math.random() * entries.length);
  entries.forEach((entry, i) => { entry.hidden = i !== selected; });
})();
