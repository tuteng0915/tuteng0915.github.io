// A family of phase-shifted curves, drawn behind the page in CSS pixels.
(() => {
  const canvas = document.querySelector('#waves');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true;
  const tau = 2 * Math.PI;
  const cursor = { x: 0, y: 0, power: 0, target: 0 };
  let w, h, compact, ink, dots, field, frame, last = 0, time = 0;
  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    compact = w <= 720;
    const scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3600000 / (w*h)));
    canvas.width = Math.round(w*scale);
    canvas.height = Math.round(h*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
    const dark = document.documentElement.dataset.theme === 'dark';
    const graphite = dark ? '197,201,191' : '84,88,81';
    const stone = dark ? '200,192,179' : '129,123,107';
    const rgb = (color,a)=>'rgba('+color+','+a+')';
    ink = ctx.createLinearGradient(0,0,w,0);
    const stops = compact
      ? [[0,.32],[.12,.075],[.42,.025],[.64,.045],[.92,.14],[1,.38]]
      : [[0,.45],[.068,.07],[.18,.016],[.51,.016],[.59,.06],[.71,.34],[.85,.27],[1,.58]];
    stops.forEach(([x,a])=>ink.addColorStop(x,rgb(x===1?stone:graphite,a)));
    dots = dark ? '#d2cab9' : '#75746b';
    const radius = Math.min(w*.47,560);
    field = ctx.createRadialGradient(w*.81,h*.5,0,w*.81,h*.5,radius);
    field.addColorStop(0,rgb(graphite,dark ? .08 : .035));
    field.addColorStop(.68,rgb(graphite,.016));
    field.addColorStop(1,rgb(graphite,0));
    draw();
  }
  function draw() {
    const mid = h*.5;
    const amp = compact ? 55 : Math.min(125,w*.115,h*.28);
    const lines = compact ? 24 : 40;
    const step = Math.max(5,w/225);
    ctx.clearRect(0,0,w,h);
    ctx.globalAlpha = 1;
    ctx.fillStyle = field;
    ctx.fillRect(0,0,w,h);
    ctx.strokeStyle=ink;
    ctx.fillStyle=dots;
    ctx.lineWidth=compact ? .8 : .86;
    for(let i=0;i<lines;i++){
      const v=i/(lines-1), p=v-.5;
      const phase = .4*Math.sin(time*.32+v*1.4);
      const baseline = mid + amp*p*.57;
      function point(x) {
        const u=x/w;
        const y=baseline+amp*(.77*Math.sin(u*8.7+1.4+phase+p*3.6)
          +.42*Math.sin(u*13-1.04+time*.19-p*1.6)
          +.43*Math.cos(u*5.1+time*.14+v*3.8));
        if(!cursor.power) return y;
        const distance = ((x-cursor.x)**2+(y-cursor.y)**2)/22000;
        return distance>6 ? y : y + cursor.power*(y-cursor.y)*.7*Math.exp(-distance);
      }
      ctx.beginPath();
      for(let x=0;x<w+step;x+=step)ctx.lineTo(x,point(x));
      ctx.globalAlpha=.62+.38*Math.sin(v*Math.PI);
      ctx.stroke();
      if(i%6===2){
        const u=(v*3.17+time*.031)%1, x=w*u;
        const opacity=Math.max(0,Math.min(1,(u-.55)*6,(1-u)*12));
        if(!opacity)continue;
        ctx.globalAlpha=opacity*.68;
        ctx.beginPath();ctx.arc(x,point(x),1.8,0,tau);ctx.fill();
      }
    }
  }
  function animate(now) {
    frame=0;
    const dt=now-last;
    if(dt>=1000/(compact?18:30)){
      time+=Math.min(dt,80)/1000;
      last=now;
      cursor.power+=(cursor.target-cursor.power)*.14;
      if(cursor.power<.002)cursor.power=0;
      draw();
    }
    if(visible&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(animate);
  }
  function refresh(){
    cancelAnimationFrame(frame);
    cursor.target=cursor.power=0;
    draw();
    if(visible&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(animate);
  }
  window.addEventListener('pointermove',e=>{
    if(motion.matches||e.pointerType!=='mouse'||compact)return;
    if(!visible)return;
    cursor.x=e.clientX;cursor.y=e.clientY-canvas.getBoundingClientRect().top;cursor.target=1;
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>{cursor.target=0;});
  addEventListener('blur',()=>{cursor.target=0;});
  document.addEventListener('visibilitychange',refresh);
  motion.addEventListener('change',refresh);
  addEventListener('scroll',()=>{cursor.target=0;},{passive:true});
  new MutationObserver(resize).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    refresh();
  }).observe(canvas);
  resize();
  refresh();
})();
