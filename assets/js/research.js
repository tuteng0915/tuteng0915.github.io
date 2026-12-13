// Conceptual sketches for the research overview. Paper figures stay in Publications.
const researchPlots = {
  bundle() {
    const garments = [
      '<path fill="var(--cloth)" d="M-10-20l-18 8 6 14 8-3v23h28V-1l8 3 6-14-18-8Q0-9-10-20Z"/><path d="M-7-18Q0-9 7-18M-13 17h26M3-6h7v6L7 2 3 0Z"/>',
      '<path d="M-10-6v-6a10 10 0 0 1 20 0v6"/><path fill="var(--accent)" d="M-19-7h38l4 26h-46Z"/><path d="M-18-6Q0 12 18-6M-3 2h6v4h-6Z"/>',
      '<path fill="var(--cloth)" d="M-24-11l10 3 7-6 19 14 11 2q6 1 5 12h-53Z"/><path d="M-24 8h52M-2-10l-5 5 M4-6l-5 5 M10-2L5 3 M-24-3q10 0 12 11"/>'
    ];
    const stages = ['Masked','Step 1','Step 2','Bundle'];
    return stages.map((label, i) => {
      const x=53+i*124;
      const items=garments.map((path,j)=>{
        const visible=i>[1,2,0][j];
        return `<g transform="translate(${x},${47+j*70})">
          ${visible ? path : '<rect x="-26" y="-19" width="52" height="38" rx="6" class="mask"/><text y="5">?</text>'}
        </g>`;
      }).join('');
      return items + `<text x="${x}" y="249">${label}</text>` +
        (i<3?`<path d="M${x+43} 117h36m-6-6 6 6-6 6" class="arrow"/>`:'');
    }).join('');
  },
  music() {
    const pitches=[2,4,6,5,1,3,4,7,5];
    const staff=Array.from({length:5},(_,i)=>`<path d="M25 ${54+i*10}h428" class="guide"/>`).join('');
    const notes=pitches.map((pitch,i)=>{
      const x=46+i*48, y=99-5*pitch;
      const wave=Array.from({length:23},(_,j)=>{
        const amp=2+Math.abs(Math.sin(j*(.34+.03*pitch)))*Math.exp(-j/13)*(28+pitch*5);
        return `M${x+2*j-8} ${183-amp}v${amp*2}`;
      }).join('');
      return `<path class="guide" d="M${x} 102v117" stroke-dasharray="2 5"/>
      <ellipse fill="currentColor" cx="${x}" cy="${y}" rx="7" ry="5" transform="rotate(-24 ${x} ${y})"/>
      <path d="M${x+6} ${y-2}v-32"/><path d="${wave}" stroke-width="1.35"/>`;
    }).join('');
    return staff+notes+'<text class="caption" x="240" y="249">Score &amp; recording</text>';
  }
};

let selectDirection;
function renderResearch(directions = [], papers) {
  const mount = qs('#directions');
  const plot = qs('#researchPlot');
  const buttons=[];
  function show(index,highlight=true) {
    const d = directions[index];
    if(highlight) {
      document.dispatchEvent(new CustomEvent('direction-changed',{detail:[...d.papers,...(d.related||[])]}));
    }
    buttons.forEach((button,i) => button.setAttribute('aria-pressed',String(i===index)));
    const drawing = researchPlots[d.diagram]?.();
    plot.hidden = !drawing;
    if (!drawing) {
      plot.replaceChildren();
      plot.removeAttribute('aria-label');
      return;
    }
    plot.setAttribute('aria-label',d.alt);
    plot.innerHTML = `<svg aria-hidden="true" viewBox="0 0 480 270" stroke="currentColor"
      stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs><filter id="inkEdges" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency=".17" numOctaves="3" seed="27" result="grain"/>
        <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.7" xChannelSelector="R" yChannelSelector="G"/>
      </filter></defs>
      <g filter="url(#inkEdges)">${drawing}</g></svg>`;
    // Keep the ink effect on the drawing, with the lettering set separately.
    const svg=plot.querySelector('svg');
    for(const label of svg.querySelectorAll('text')){
      const group=label.parentNode;
      if(group.hasAttribute('transform')) label.setAttribute('transform',group.getAttribute('transform'));
      svg.append(label);
    }
  }
  selectDirection = show;
  directions.forEach((direction,i)=>{
    const button = el('button',{type:'button','aria-controls':'researchPlot',onclick:()=>show(i)},[direction.topic]);
    buttons.push(button);
    const refs = el('div',{class:'refs'});
    for (const id of direction.papers) {
      const paper = papers.find(p=>p.id===id);
      if (!paper) continue;
      const a=el('a',{href:'#'+id,title:paper.title},[id+' ↘']);
      a.addEventListener('click',()=>{
        show(i);
      });
      refs.append(a);
    }
    const row=el('div',{class:'direction'},[button,el('p',{},[direction.question]),refs]);
    mount.append(row);
  });
  if(buttons.length) show(0,false);
}
