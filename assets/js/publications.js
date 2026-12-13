function bibtex(p) {
  const type = p.arxiv || p.venue === 'TKDE' ? 'article' : 'inproceedings';
  const attrs = {
    title: '{' + p.title + '}',
    author: p.citationAuthors || p.authors.split(', ').join(' and '),
    [type === 'article' ? 'journal' : 'booktitle']: p.arxiv ? 'arXiv preprint arXiv:' + p.arxiv : p.book,
    year: p.year,
    doi: p.doi,
    eprint: p.arxiv,
    archivePrefix: p.arxiv ? 'arXiv' : null,
    url: p.doi ? 'https://doi.org/' + p.doi : p.url
  };
  return '@'+type+'{'+p.id.toLowerCase()+p.year+',\n'+Object.entries(attrs)
    .filter(([,value])=>value)
    .map(([key,value])=>'  '+key+' = {'+value+'}').join(',\n')+'\n}';
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    toast(label + ' copied');
  } catch {
    const dialog = qs('#copyDialog');
    qs('h3',dialog).textContent = 'Copy ' + label;
    const field = qs('textarea',dialog);
    field.value = text;
    dialog.showModal();
    field.select();
  }
}

function renderNews(items) {
  for (const n of items) {
    const link = n.paper ? { href:'#'+n.paper } : {href:n.url, target:'_blank', rel:'noopener noreferrer'};
    qs('#newsList').append(el('li',{},[
      el('span',{},[n.date]),el('a',link,[n.text,el('span',{'aria-hidden':true},[n.paper?' ↘':' ↗'])])
    ]));
  }
}

function renderPublications(papers,name,directions) {
  const topic=qs('#topic');
  const filters=qsa('[data-filter]');
  let filter='all';
  directions.forEach((d,index)=>topic.add(new Option(d.topic,String(index))));
  const rows=[...papers].sort((a,b)=>b.year-a.year).map(p=>{
    const resources=[
      ['PDF',p.pdf?'assets/papers/'+p.pdf:p.url?.includes('/pdf')?p.url:null],
      ['DOI',p.doi && 'https://doi.org/'+p.doi],
      ['arXiv',p.url?.includes('arxiv.org')?p.url:null],
      ['Project',p.project],['Code',p.code],['Slides',p.slides],['Poster',p.poster],['Talk',p.talk]
    ].filter(([,url])=>url);
    const link=(url,title)=>el('a',{href:url,target:'_blank',rel:'noopener noreferrer'},[title]);
    const authors=el('p',{class:'authors'});
    p.authors.split(', ').forEach((person,i)=>{
      if(i) authors.append(', ');
      authors.append(person===name?el('strong',{},[name]):person);
    });
    const meta=el('div',{class:'paperMeta'},[el('span',{class:'venue'},[p.venue]),String(p.year)]);
    if(p.award) meta.append(el('span',{class:'award'},['✧ '+p.award]));
    if(p.note) meta.append(el('span',{class:'note'},[p.note]));
    const abstract=el('p',{class:'abstract',id:p.id+'-abstract',hidden:true},[p.abstract]);
    const toggle=el('button',{'aria-expanded':false,'aria-controls':abstract.id},['Abstract']);
    toggle.onclick=()=>{
      abstract.hidden=!abstract.hidden;
      toggle.setAttribute('aria-expanded',String(!abstract.hidden));
    };
    const copy=(text,label,display)=>el('button',{title:'Copy '+label,onclick:()=>copyText(text,label)},[display]);
    const links=el('div',{class:'paperLinks'},[
      ...resources.map(([label,url])=>link(url,label)),el('span',{class:'paperTools'},[toggle,
      copy(bibtex(p),'BibTeX','BibTeX'),
      copy('https://tuteng0915.github.io/#'+p.id,'link','Copy link')])
    ]);
    const heading=el('h3',{},[resources.length?link(resources[0][1],p.title):p.title]);
    const item=el('article',{class:'paper',id:p.id},[paperFigure(p),
      el('div',{class:'paperText'},[meta,heading,el('p',{class:'takeaway'},[p.takeaway]),authors,links,abstract])]);
    return {item,first:p.authors.split(', ')[0]===name,preprint:p.venue==='Preprint'};
  });
  qs('#pubList').replaceChildren(...rows.map(r=>r.item));
  const result=qs('#resultCount');
  function apply() {
    const direction=directions[topic.value];
    const ids=direction && [...direction.papers,...(direction.related||[])];
    for(const b of filters) b.setAttribute('aria-pressed',String(b.dataset.filter===filter));
    for(const row of rows) row.item.hidden=(filter!=='all'&&!row[filter])||(ids&&!ids.includes(row.item.id))||false;
    const count=rows.filter(row=>!row.item.hidden).length;
    result.classList.toggle('sr-only',count>0);
    result.textContent=count ? count+(count===1?' publication':' publications') : 'No papers match both filters. ';
    if(!count)result.append(el('button',{onclick:reset},['Clear filters']));
  }
  function reset(){filter='all';topic.value='';highlight([]);apply();}
  filters.forEach(b=>b.onclick=()=>{filter=b.dataset.filter;apply();});
  topic.onchange=()=>{apply(); if(topic.value)selectDirection(Number(topic.value));else highlight([]);};
  function reveal(hash) {
    const target=rows.find(r=>'#'+r.item.id===hash);
    if(target?.item.hidden) reset();
    return target;
  }
  document.addEventListener('click',event=>{
    const a=event.target.closest('a[href^="#"]');
    if(a)reveal(a.hash);
  });
  addEventListener('hashchange',()=>{
    const target=rows.find(r=>'#'+r.item.id===location.hash);
    if(target?.item.hidden){reset();target.item.scrollIntoView();}
  });
  function highlight(ids) {
    for(const row of rows) row.item.classList.toggle('related',ids.includes(row.item.id));
  }
  document.addEventListener('direction-changed',event=>highlight(event.detail));
  apply();
}
