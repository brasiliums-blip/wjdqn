document.addEventListener('click', function(e){
  const card = e.target.closest('.card');
  if(!card) return;
  const url = card.dataset.url;
  if(!url) return;
  window.open(url, '_blank', 'noopener');
});

window.addEventListener('beforeinstallprompt', (e) => {
  window.deferredPrompt = e;
});