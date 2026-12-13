/* eslint-disable no-console */

const qs = (s, el = document) => el.querySelector(s);
const qsa = (s, el = document) => Array.from(el.querySelectorAll(s));

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    if (k === 'class') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, String(v));
  }
  for (const c of children) node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  return node;
}

function icon(name) {
  const icons = {
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10.6 13.4a1 1 0 0 0 1.4 1.4l4.95-4.95a3 3 0 0 0-4.24-4.24l-2.12 2.12a1 1 0 1 0 1.42 1.42l2.12-2.12a1 1 0 0 1 1.4 1.4l-4.95 4.95z"/><path fill="currentColor" d="M13.4 10.6a1 1 0 0 0-1.4-1.4L7.05 14.15a3 3 0 0 0 4.24 4.24l2.12-2.12a1 1 0 1 0-1.42-1.42l-2.12 2.12a1 1 0 0 1-1.4-1.4l4.95-4.95z"/></svg>',
    external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3z"/><path fill="currentColor" d="M5 5h6v2H7v10h10v-4h2v6H5V5z"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"/></svg>',
    copy: '<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M16 1H4a2 2 0 0 0-2 2v12h2V3h12V1zm4 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h12v14z\"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 14.6A8.5 8.5 0 0 1 9.4 3a7 7 0 1 0 11.6 11.6z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12zm0-16a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1zm0 18a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zm10-9a1 1 0 0 1-1 1h-2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1zM5 12a1 1 0 0 1-1 1H2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1zm14.07-7.07a1 1 0 0 1 0 1.41l-1.41 1.41a1 1 0 1 1-1.41-1.41l1.41-1.41a1 1 0 0 1 1.41 0zM7.76 17.66a1 1 0 0 1 0 1.41l-1.41 1.41a1 1 0 1 1-1.41-1.41l1.41-1.41a1 1 0 0 1 1.41 0zm11.31 1.41a1 1 0 0 1-1.41 0l-1.41-1.41a1 1 0 1 1 1.41-1.41l1.41 1.41a1 1 0 0 1 0 1.41zM7.76 6.34a1 1 0 0 1-1.41 0L4.94 4.93a1 1 0 1 1 1.41-1.41l1.41 1.41a1 1 0 0 1 0 1.41z"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.93c.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.53-1.35-1.3-1.71-1.3-1.71-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.72 1.26 3.38.96.1-.75.41-1.26.74-1.55-2.56-.29-5.26-1.28-5.26-5.72 0-1.26.45-2.3 1.2-3.11-.12-.3-.52-1.52.11-3.17 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.82 0c2.22-1.5 3.2-1.19 3.2-1.19.63 1.65.23 2.87.12 3.17.75.81 1.2 1.85 1.2 3.11 0 4.45-2.71 5.42-5.29 5.71.42.37.8 1.1.8 2.22 0 1.6-.01 2.9-.01 3.29 0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.25c0-1.25-.02-2.85-1.74-2.85-1.74 0-2 1.36-2 2.76v5.34H9.61V9h3.41v1.56h.05c.47-.9 1.62-1.85 3.33-1.85 3.56 0 4.22 2.34 4.22 5.38v6.36zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z"/></svg>',
    scholar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2 2 7l10 5 8-4.07V13a5 5 0 1 1-10 0V9.83L4 7.2v4.65a8 8 0 1 0 16 0V7L12 2zm0 0"/></svg>',
    xhs: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 3h4l4 18H8l-4-18zm12 0h4l-4 18h-4l4-18z"/></svg>'
  };
  return icons[name] || icons.external;
}

function renderLinks(profile) {
  const links = qs('#quickLinks');
  const buttons = [];
  const makeLink = (l) => el('a', { href:l.url, target:'_blank', rel:'noopener noreferrer' },
    [el('span',{html:icon(l.label==='Google Scholar'?'scholar':l.label.toLowerCase())}),l.label]);
  const copyControl = (l) => el('button',{type:'button', title:'Copy '+l.label, 'aria-label':'Copy '+l.label,
    onclick: async () => {
      try { await navigator.clipboard.writeText(l.copy); toast(l.toast); }
      catch { window.prompt('Copy '+l.label, l.copy); }
    }},[el('span',{html:icon(l.label==='Email'?'email':'copy')}),l.label==='Email'?l.copy:l.label]);
  for(const l of profile.links_copy) if(l.label==='Email') buttons.push(copyControl(l));
  for(const l of profile.links_open) buttons.push(makeLink(l));
  for(const l of profile.links_copy) if(l.label!=='Email') buttons.push(copyControl(l));
  links.replaceChildren(...buttons);
}

function renderEducation(schools) {
  const mount = qs('#eduList');
  if (!mount) return;
  mount.innerHTML = '';

  for (const s of schools || []) {
    const logo = s.logo || '';
    const logoNode = logo
      ? el('img', { class: 'eduLogo__img', src: logo, alt: `${s.school} logo`, loading: 'lazy' })
      : el('div', { class: 'eduLogo__placeholder' }, ['Logo']);

    const programs = (s.programs || []).map(p => {
      const details = (p.details || []).filter(Boolean).map(d => el('li', {}, [d]));
      return el('div', { class: 'eduProg' }, [
        el('div', { class: 'eduProg__top' }, [
          el('div', { class: 'eduProg__degree' }, [p.degree]),
          el('div', { class: 'eduProg__dates' }, [p.dates])
        ]),
        details.length ? el('ul', { class: 'eduProg__details' }, details) : el('div')
      ]);
    });

    mount.appendChild(
      el('article', { class: 'card eduCard' }, [
        el('div', { class: 'eduCard__head' }, [
          el('div', { class: 'eduLogo' }, [logoNode]),
          el('div', { class: 'eduCard__school' }, [s.school])
        ]),
        el('div', { class: 'eduCard__body' }, programs)
      ])
    );
  }
}


function renderExperience(exp) {
  for (const role of [...exp.research,...exp.internship]) {
    const logo=el('img',{src:role.logo,alt:'',class:'expLogo',loading:'lazy'});
    qs('#expList').append(el('article',{class:'role'},[logo,
      el('div',{},[el('h3',{},[role.org]),el('div',{class:'position'},[role.role]),el('p',{},[role.summary])]),
      el('span',{class:'expOrg__dates'},[role.dates])
    ]));
  }
}

function renderNotes(id,items) {
  for(const item of items) qs('#'+id+' .triptych').append(el('div',{},[
    el('h3',{},[item.title]),el('p',{},[item.text])
  ]));
}

function renderSkills(groups) {
  const mount = qs('#skillsGrid');
  if (!mount) return;
  mount.innerHTML = '';

  for (const g of groups || []) {
    mount.appendChild(
      el('div', { class: 'card' }, [
        el('h3', { class: 'skillGroup__title' }, [g.group]),
        el('div', { class: 'skillGroup__items' }, (g.items || []).map(x => el('span', { class: 'tag' }, [x])))
      ])
    );
  }
}

function renderHonors(items) {
  const mount = qs('#honorsList');
  if (!mount) return;
  mount.innerHTML = '';

  const honors = items || [];
  for (const h of honors) {
    const title = h.title || h.name || 'Honor';
    const rightParts = [];
    if (h.org) rightParts.push(h.org);
    if (h.year) rightParts.push(h.year);
    const right = rightParts.join(' · ');

    mount.appendChild(
      el('div', { class: 'card' }, [
        el('div', { class: 'honorRow' }, [
          el('div', { class: 'honorRow__left' }, [title]),
          right ? el('div', { class: 'honorRow__right' }, [right]) : el('div')
        ])
      ])
    );
  }
}

function setupNav() {
  const header=qs('header'), anchors=qsa('#navMenu a');
  const sections=anchors.map(a=>qs(a.hash));
  let current=anchors[0];
  function track(){
    const bottom=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
    const cutoff=header.getBoundingClientRect().bottom+50;
    const index=bottom ? anchors.length-1 : Math.max(0,sections.findLastIndex(s=>s.getBoundingClientRect().top<=cutoff));
    const active=anchors[index];
    if(current===active)return;
    current.removeAttribute('aria-current');
    current=active;
    current.setAttribute('aria-current','location');
  }
  window.addEventListener('scroll',track,{passive:true});
  window.addEventListener('resize',track);
  track();
}
function setupThemeToggle(){
  const btn=qs('#themeToggle'), root=document.documentElement;
  function refresh(){
    const dark=root.dataset.theme==='dark';
    btn.innerHTML=icon(dark?'sun':'moon');
    btn.title=dark?'Switch to light mode':'Switch to dark mode';
    btn.setAttribute('aria-label',btn.title);
  }
  btn.onclick=()=>{
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
    try{localStorage.setItem('theme',root.dataset.theme);}catch{}
    refresh();
  };
  refresh();
}
function toast(message) {
  const t = qs('#toast');
  if (!t) return;
  t.textContent = message;
  t.classList.add('is-visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => t.classList.remove('is-visible'), 1400);
}


async function init() {
  setupThemeToggle();

  try {
    const res=await fetch('data.json',{cache:'no-cache'});
    if(!res.ok) throw new Error('Cannot load data');
    const data=await res.json();
    const person=data.profile;
    for(const selector of ['#brandName','#nameHeading','#footerName']) qs(selector).textContent=person.name_en;
    qs('#nameZh').textContent=person.name_zh;
    qs('.affiliation').lastChild.textContent=person.affiliation;
    const time=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Singapore',hour:'2-digit',minute:'2-digit'});
    function tick(){
      const date=new Date();
      qs('#footerYear').textContent=date.getFullYear();
      qs('#localTime').textContent=person.location+' · '+time.format(date);
    }
    tick();setInterval(tick,30000);
    const about=qs('#aboutText');
    for(const text of person.about) about.append(el('p',{},[text]));
    const photo=qs('#profilePhoto');
    photo.alt=person.photo.alt;
    photo.onerror=()=>{photo.onerror=null; photo.src=person.photo.placeholder;};
    if(photo.getAttribute('src')!==person.photo.src)photo.src=person.photo.src;
    renderLinks(person);
    qs('#cv').href=person.cv;
    renderNews(data.news);
    renderPublications(data.publications,person.name_en,data.research);
    renderNotes('service',data.service);
    renderNotes('beyond',data.beyond);
    renderGallery(data.gallery);
    renderResearch(data.research,data.publications);
    renderEducation(data.education);
    renderExperience(data.experience);
    renderSkills(data.skills);
    renderHonors(data.honors);
    setupNav();
    if(location.hash==='#skills')qs('#skills').open=true;
    if(location.hash && document.getElementById(location.hash.slice(1))) document.getElementById(location.hash.slice(1)).scrollIntoView({behavior:'instant'});
  } catch(e) {
    console.error(e);
    qs('#resultCount').className='error';
    qs('#resultCount').textContent='Could not load the profile. Please reload the page.';
  }
}
init();
