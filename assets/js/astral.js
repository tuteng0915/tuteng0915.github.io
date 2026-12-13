// Reuse a single, stable pencil drawing across the section dividers.
(() => {
  const root=document.documentElement;
  const plates = ['research','education','beyond'].map(id => {
    const plate = document.createElement('canvas');
    plate.className = 'atlas-fragment';
    plate.setAttribute('aria-hidden', 'true');
    document.getElementById(id).append(plate);
    return plate;
  });
  // The same engraving supplies all fragments at the same resolution.
  const surface = document.createElement('canvas');
  surface.width = 1920;
  surface.height = 960;
  const c = surface.getContext('2d');
  if (!c) return;
  const tau=2*Math.PI, {sin,cos}=Math;
  let seed;
  function jitter(amount) {
    seed=seed*16807%2147483647;
    return amount*(2*seed/2147483647-1);
  }
  function stroke(color,alpha,width=.8,dash=[]) {
    c.globalAlpha=Math.min(1,alpha*(1+jitter(.12)));
    c.strokeStyle=color;
    c.lineWidth=width*(1+jitter(.18));
    c.setLineDash(dash);
    c.stroke();
  }
  // Continuous, slowly changing pressure and occasional retracing.
  function pencilArc(x,y,r,start,end,color,alpha,width,dash=[]) {
    const phase=jitter(tau), lift=jitter(tau), drift=Math.min(1.35,r*.024);
    const length=Math.ceil((end-start)*r/3);
    function point(i,pass=0) {
      const t=start+(end-start)*i/length;
      const radius=r+drift*(.62*sin(7*t+phase)+.23*sin(23*t+lift)+.13*sin(51*t-phase)
        +pass*(sin(t*9+lift)*.64+1.12))+jitter(Math.min(.2,drift*.26));
      return [x+radius*cos(t),y+radius*sin(t)];
    }
    c.beginPath();
    for(let i=0;i<=length;i++)c.lineTo(...point(i));
    stroke(color,alpha,width,dash);
    if(r<25||dash.length||width>2)return;
    for(let i=2;i<length-5;){
      const n=Math.min(length,i+Math.round(19+jitter(11)));
      c.beginPath();
      for(let j=i;j<=n;j++)c.lineTo(...point(j,1));
      stroke(color,alpha*.52,width*.72);
      i=n+Math.round(30+jitter(19));
    }
  }
  function arc(r,color,a,width,dash) {
    pencilArc(0,0,r,0,tau,color,a,width,dash);
  }
  function dot(x,y,r,color,alpha) {
    c.fillStyle=color;c.globalAlpha=alpha;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
  }
  function jewel(x,y,r,color,alpha,tilt=0) {
    c.save();c.translate(x,y);c.rotate(tilt);
    c.beginPath();c.moveTo(0,-r);
    for(let j=0;j<4;j++) {
      c.quadraticCurveTo(0,0,r,0);c.rotate(tau/4);
    }
    c.fillStyle=color;c.globalAlpha=alpha;c.fill();c.restore();
  }
  function repeat(count,draw,phase=0){
    c.save();c.rotate(phase);
    for(let i=0;i<count;i++){
      c.save();c.rotate(jitter(.09)*tau/count);
      c.scale(1+jitter(.009),1+jitter(.07));draw(i);c.restore();
      c.rotate(tau/count);
    }
    c.restore();
  }
  function engrave(){
    seed=4713;
    c.resetTransform();
    c.clearRect(0,0,surface.width,surface.height);
    const dark=root.dataset.theme==='dark';
    const copper=dark?'#d2cfc5':'#55584f',clay=dark?'#b3b4ac':'#62675d';
    const accent=getComputedStyle(root).getPropertyValue('--signal').trim();
    c.save();c.translate(960,0);c.scale(2,2);
    c.lineCap="round";c.lineJoin="round";
    const paper=getComputedStyle(root).getPropertyValue('--bg').trim();
    const sienna=dark?'#cecbbf':'#45433b', ochre=dark?'#c0bcaf':'#6b695c';
    const ink=c.createLinearGradient(-270,-185,225,205);
    ink.addColorStop(0,clay);ink.addColorStop(.44,sienna);ink.addColorStop(1,copper);
    function paint(color,alpha){
      c.globalAlpha=alpha;c.fillStyle=color;c.fill();
    }
    function line(points,col=ink,a=.45,weight=.75,dash=[]){
      c.beginPath();
      c.moveTo(...points[0]);
      for(let i=1;i<points.length;i++){
        const [x,y]=points[i-1],[u,v]=points[i];
        c.quadraticCurveTo((x+u)/2+jitter(1.1),(y+v)/2+jitter(1.2),u+jitter(.48),v+jitter(.5));
      }
      stroke(col,a,weight,dash);
    }
    function ring(px,py,r,col=ink,a=.6,width=.75) {
      pencilArc(px,py,r,-.1,tau+.2,col,a,width);
    }
    function pearl(px,py,r,col=ink){
      dot(px,py,r,paper,1);ring(px,py,r,col,.8,.9);
      dot(px,py,.45*r,col,.8);
    }
    function band(start,end,color,alpha) {
      arc((start+end)/2,color,alpha,end-start);
    }
    function spire(origin,radius,angle) {
      const z=radius-origin;
      c.beginPath();c.moveTo(origin,0);
      c.bezierCurveTo(origin+.21*z,-angle,origin+.61*z,-angle,radius,0);
      c.bezierCurveTo(origin+.61*z,angle,origin+.21*z,angle,origin,0);
      c.closePath();
    }
    // The outer field is divided into small vaulted chambers.
    dot(0,0,292,paper,.89);
    for(const radius of [277,292,311,335]){
      arc(radius,ink,.48,.76,radius===311?[1,4]:[]);
    }
    repeat(16,i=>{
      c.save();c.translate(281,0);
      const col=i%2?copper:sienna;
      for(let j=0;j<10;j+=2){
        ring(0,0,6+2.7*j,col,.56,.74);
      }
      repeat(8,()=>{dot(26,0,1.52,col,.66);});
      ring(0,0,9,col,.7);jewel(0,0,7,col,.82);
      c.restore();
      c.rotate(tau/32);
      line([[243,0],[345,0]],ink,.54,.72);
      for(const s of [-1,1]) {
        line([[256,0],[269,s*11],[280,s*11],[302,0],[315,s*4],[339,0]],ink,.6);
        line([[260,s*14],[278,s*15],[309,0]],ink,.61);
      }
      pearl(302,0,3.2);jewel(328,0,6,sienna,.88);
      if(i%2===0){
        line([[291,0],[421,0]],ink,.7,.9);
        ring(365,0,18);ring(365,0,20);
        c.save();c.translate(365,0);
        repeat(8,()=>{spire(1,16,3);stroke(ink,.7);});
        c.restore();pearl(365,0,3);dot(420,0,1.9,accent,.9);
      }
    },tau/32);
    dot(0,0,255,paper,.97);
    // Tapered keys repeat in groups.
    const amplitudes=[.22,.56,1,.44,.72,.92,.39,.18];
    band(219,255,copper,.09);
    arc(218,sienna,.54,1.3);
    repeat(96,i=>{
      const peak=amplitudes[i%8];
      const col=i%16<8?sienna:copper;
      const r=229+peak*20+jitter(3);
      line([[222,-3.6],[253,-4.15]],col,.5,.65);
      spire(222,r,3.65);
      paint(col,i%2?.34:.18);stroke(col,.76,.88);
      dot(227,0,1.02,paper,.96);
      dot(250.5,0,i%4?1.15:1.75,col,.74);
      if(i%8===0){
        line([[219,-3.5],[264,-4.3]],col,.84,1.15);
        pearl(256,-4,2.2,accent);
      }
    });
    for (const r of [212,221,248,255])arc(r,ink,.8,r===255?1.3:.64);
    repeat(96,i=>{if(i%4===0)ring(214.5,0,1.85,sienna,.8);else dot(214.5,0,.9,sienna,.82)});
    // Nested lobes with negative-space fans, venation and small orbital diagrams.
    band(134,209,ochre,.105);
    repeat(12,i=>{
      const col=i%2?sienna:copper;
      spire(126,211,29+jitter(2));
      paint(col,.085);stroke(ink,.97,1.36);
      c.save();c.clip();
      for(let j=-19;j<=20;j+=3.8) {
        const x=166+j*1.65;
        line([[x-5,j-13],[x+8,j+16]],col,.43,.78);
      }
      c.restore();
      for(const side of [-1,1]){
        c.save();c.scale(1,side);
        c.beginPath();c.moveTo(134,0);
        c.bezierCurveTo(150,16+jitter(2),183,24+jitter(2),205,0);
        stroke(col,.8,1.08);
        line([[165,0],[180,11],[194,7],[204,0]],col,.84,1);
        c.restore();
      }
      line([[127,0],[214,0]],col,.73,1);
      dot(165,0,13,paper,1);
      ring(165,0,14,ink,.95,1.2);ring(165,0,11,col,.68);
      c.save();c.translate(165,0);
      repeat(6,()=>{spire(1,10,3);stroke(ink,.89,1);},i*.12);
      c.restore();dot(165,0,2,sienna,.85);
      jewel(193,0,6.5,col,.89);
      c.rotate(tau/24);
      for(let j=0;j<7;j+=2){
        c.beginPath();c.moveTo(138,-10+j*3.3);c.quadraticCurveTo(176,-18+j*6,206,0);
        stroke(col,.66,.76);
      }
      for(let j=0;j<6;j+=2)ring(193,0,3+j*2.5,col,.84);
      ring(193,0,16,col,.77);
      dot(193,0,4,col,.78);dot(193,0,1.6,paper,.97);
      repeat(2,j=>{
        const s=j===0?1:-1;
        for(let l=0;l<7;l+=2)dot(178+4*l,s*(10+l*2.6),1.28,col,.79);
      });
    },tau/24);
    arc(209,ink,.84,2);arc(132,ink,.78,1.1);
    band(119,131,sienna,.25);
    repeat(48,i=>{
      ring(125,0,4.1,sienna,.84);
      dot(125,0,1.75,i%6===0?accent:sienna,.9);
    });
    for(const r of [116,118,120,131,135])arc(r,ink,.9,.8);
    // Straight meridians and pearl strings interrupt the concentric rhythm.
    repeat(8,i=>{
      const col=i%2?sienna:accent;
      line([[140,0],[384,0]],col,.81,.92);
      for(const side of [-1,1]) {
        line([[173,side*5],[197,side*5],[218,0],[232,side*4],[255,0],[262,side*4],[304,0]],col,.66,.7);
      }
      for (const r of [155,172,206,218,255,282,306,381])pearl(r,0,r===255?3.6:2.1,col);
      jewel(340,0,11,col,.98);
    },.0);
    c.restore();
    plates.forEach(crop);
  }
  function crop(plate) {
    const w=plate.clientWidth,h=plate.clientHeight;
    if (!w || !h) return;
    const dpr=Math.min(3,Math.max(2,window.devicePixelRatio || 1));
    plate.width=Math.round(w*dpr);
    plate.height=Math.round(h*dpr);
    const ctx=plate.getContext('2d');
    const scale=Math.max(h/122,w/600);
    const offset={research:158,education:187,beyond:172};
    const start=h<44 ? 196 : offset[plate.parentElement.id];
    ctx.scale(dpr*scale,dpr*scale);
    ctx.translate(w/(2*scale),-start);
    ctx.rotate({research:.062,education:-.115,beyond:.19}[plate.parentElement.id]);
    ctx.drawImage(surface,-480,0,960,480);
  }
  const observer = new ResizeObserver(entries => entries.forEach(e=>crop(e.target)));
  plates.forEach(plate => observer.observe(plate));
  new MutationObserver(engrave).observe(root,{attributes:true,attributeFilter:['data-theme']});
  engrave();
})();
