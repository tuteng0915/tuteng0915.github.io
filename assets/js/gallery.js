function renderGallery(gallery) {
  if (!gallery?.photos?.length) return;
  const { photos } = gallery;
  const reel = qs('#reel'), controls = qs('.reelControls');
  const [back,forward] = qsa('button',controls);
  const dialog = qs('#photoDialog'), full = qs('img',dialog);
  const [close,previous,next] = qsa('button',dialog);
  const number = i => String(i+1).padStart(2,'0');
  const caption = photo => photo.place+' · '+photo.year;
  let index = 0;

  function show(i) {
    index = (i+photos.length)%photos.length;
    const photo = photos[index];
    full.src = photo.src;
    full.alt = photo.alt;
    qs('span',dialog).textContent = number(index)+' / '+number(photos.length-1)+'     '+caption(photo);
    if(!dialog.open) dialog.showModal();
  }
  photos.forEach((photo,i)=>{
    const image=el('img',{src:photo.src,alt:photo.alt,loading:'lazy',decoding:'async'});
    const open=el('button',{type:'button','aria-haspopup':'dialog',
      'aria-label':'View photograph '+number(i)+', '+caption(photo)+'. '+photo.alt,
      onclick:()=>show(i)},[image,el('span',{},[caption(photo)])]);
    reel.append(open);
  });
  qs('#galleryTitle').textContent=gallery.title;
  controls.hidden=photos.length<2;
  next.hidden=previous.hidden=controls.hidden;
  reel.hidden=false;
  const update=()=>{
    back.disabled=reel.scrollLeft<=1;
    forward.disabled=reel.scrollLeft+reel.clientWidth>=reel.scrollWidth-1;
  };
  function slide(step) {
    const stride = reel.children[1].offsetLeft - reel.children[0].offsetLeft;
    const destination = (Math.round(reel.scrollLeft/stride)+step)*stride;
    reel.scrollTo({left:destination});
  }
  back.onclick=()=>slide(-1);
  forward.onclick=()=>slide(1);
  reel.addEventListener('scroll',update,{passive:true});
  new ResizeObserver(update).observe(reel);
  update();
  close.onclick=()=>dialog.close();
  previous.onclick=()=>show(index-1);
  next.onclick=()=>show(index+1);
  dialog.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight')show(index+1);
    if(e.key==='ArrowLeft')show(index-1);
  });
  dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
  let start;
  full.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null;},{passive:true});
  full.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)) show(index+(dx<0?1:-1));
    start=null;
  },{passive:true});
}
