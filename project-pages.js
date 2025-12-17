// scroll reveal for .pp-section and simple light interactions
document.addEventListener('DOMContentLoaded', ()=>{

  // reveal on scroll
  const revealEls = document.querySelectorAll('.pp-section, .card, .gallery, .badge');
  const onScroll = () => {
    const h = window.innerHeight;
    for(const el of revealEls){
      const r = el.getBoundingClientRect();
      if(r.top < h - 60){
        el.style.transform = 'translateY(0)';
        el.style.opacity = 1;
        el.style.transition = 'all .6s cubic-bezier(.2,.9,.2,1)';
      } else {
        el.style.transform = 'translateY(20px)';
        el.style.opacity = .0;
      }
    }
  };
  // initial state
  revealEls.forEach(el => { el.style.opacity = 0; el.style.transform = 'translateY(20px)'; });
  onScroll();
  window.addEventListener('scroll', onScroll);

  // accordion
  document.querySelectorAll('.acc-btn').forEach(btn=>{
    btn.addEventListener('click', ()=> {
      const panel = btn.nextElementSibling;
      const open = panel.style.display === 'block';
      document.querySelectorAll('.acc-panel').forEach(p => p.style.display='none');
      panel.style.display = open ? 'none' : 'block';
    })
  });

  // image lightbox (very small)
  document.querySelectorAll('.gallery img').forEach(img=>{
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', ()=>{
      const overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.inset = 0;
      overlay.style.background = 'rgba(0,0,0,0.8)';
      overlay.style.display = 'flex';
      overlay.style.alignItems = 'center';
      overlay.style.justifyContent = 'center';
      overlay.style.zIndex = 9999;
      const copy = img.cloneNode();
      copy.style.maxWidth = '92%';
      copy.style.maxHeight = '92%';
      copy.style.borderRadius = '8px';
      overlay.appendChild(copy);
      overlay.addEventListener('click', ()=> document.body.removeChild(overlay));
      document.body.appendChild(overlay);
    });
  });

});
