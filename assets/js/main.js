(() => {
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const button = document.querySelector('.menu-toggle');
  const panel = document.getElementById('nav-panel');
  if (!button || !panel) return;
  document.documentElement.classList.add('js');
  function set(open) {
    panel.classList.toggle('open',open);
    button.setAttribute('aria-expanded',String(open));
    button.querySelector('span').textContent = open ? '−' : '+';
  }
  if (location.hash === '#contact') set(true);
  window.addEventListener('hashchange',()=>{if(location.hash === '#contact') set(true);});
  button.addEventListener('click',()=>set(!panel.classList.contains('open')));
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && panel.classList.contains('open')){set(false);button.focus();}});
  panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
})();
