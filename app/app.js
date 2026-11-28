'use strict';
/* PetBook — app de demonstração (sem servidor). Estado no localStorage, um por perfil. */
/* Endereço calculado a partir de onde o app está hospedado: funciona em qualquer servidor. */
const BRAND={name:'PetBook',url:new URL('.',location.href.split('#')[0]).href,version:'0.4'};

/* ---------- Perfis neste aparelho ---------- */
const ACC_KEY='petbook-accounts-v1';
let ACC=(()=>{try{return JSON.parse(localStorage.getItem(ACC_KEY)||'null')}catch(e){return null}})()||{current:null,list:[{id:'demo',name:'Gabriel',photo:F.theo,demo:true}]};
function saveAcc(){try{localStorage.setItem(ACC_KEY,JSON.stringify(ACC))}catch(e){}}
const KEY=()=>'petbook-state-v1:'+(ACC.current||'demo');

/* ---------- Estado ---------- */
const DEFAULT={liked:{},reactions:{},reposts:{},saved:{},following:{thor:1,tangerina:1,zeca:1,neve:1},blocked:['spider'],hideInRecs:true,theme:'light',
 profilePublic:true,showPetCount:true,approxLocation:true,lostAlerts:true,vaccineReminders:true,newFollowers:true,
 petVis:{},myPosts:[],extraComments:{},seenStories:{},going:{},diaryExtra:{},shares:[],sightings:[],vetMode:false,joined:{},
 chats:{},chatRead:{},glass:'normal',textSize:'normal',reduceMotion:false,dmFrom:'followers',notifs:[],profile:null,myPets:[],onboarded:false,seenTips:{}};
let S=load();
function load(){try{return Object.assign(structuredClone(DEFAULT),JSON.parse(localStorage.getItem(KEY())||'{}'))}catch(e){return structuredClone(DEFAULT)}}
function save(){try{localStorage.setItem(KEY(),JSON.stringify(S));return true}catch(e){toast('Sem espaço no aparelho para salvar. Apague algumas fotos enviadas.','triangle-alert');return false}}
/* Fotos enviadas pelo usuário ficam como data URL; as do Unsplash como id. */
const _U=U;U=(id,w)=>/^(data:|blob:|https?:|img\/)/.test(id||'')?id:_U(id,w);

/* ---------- Utilidades ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(n,cls='')=>`<i data-lucide="${n}" class="icon ${cls}"></i>`;
const ph=(id,w=900,cls='',alt='')=>`<div class="ph ${cls}"><img alt="${esc(alt)}" loading="lazy" decoding="async" onload="this.parentNode.classList.add('loaded')" onerror="this.parentNode.classList.add('loaded')" src="${U(id,w)}"></div>`;
const av=(id,cls='',alt='')=>`<span class="avatar ${cls}"><img alt="${esc(alt)}" loading="lazy" src="${U(id,160)}"></span>`;
const fmt=n=>n>=10000?(n/1000).toFixed(0)+' mil':n>=1000?(n/1000).toFixed(1).replace('.',',')+' mil':String(n);
const ago=m=>m<60?`${m} min`:m<1440?`${Math.round(m/60)} h`:`${Math.round(m/1440)} d`;
const user=id=>USERS[id]||USERS.me;
const petVis=p=>S.petVis[p.id]||p.vis;
const VIS={public:['Público','globe'],followers:['Seguidores','users'],private:['Somente eu','lock']};
const isMine=p=>p.owner==='me';
/* Regra central de visibilidade (no app real, isto roda no servidor). */
function canSee(pet){if(!pet)return false;if(isMine(pet))return true;const v=petVis(pet);if(v==='private')return false;if(v==='followers')return !!S.following[pet.id];return true;}
const blocked=sp=>S.blocked.includes(sp);
function allPosts(){return [...S.myPosts,...POSTS];}
function visiblePosts(){return allPosts().filter(p=>{const pet=PETS[p.pet];return pet&&canSee(pet)&&!blocked(pet.species)&&!(pet.memorial&&!isMine(pet));});}
/* Reações: patinha + emojis pedidos (rindo, chorando, boca aberta) + amei. */
const REACT={paw:{label:'Patinha',e:''},haha:{label:'Rindo',e:'😂'},love:{label:'Amei',e:'😍'},wow:{label:'Uau',e:'😮'},sad:{label:'Chorando',e:'😢'}};
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h);};
function myReact(p){return S.reactions[p.id]||(S.liked[p.id]?'paw':null);}
function likeCount(p){return p.likes+(myReact(p)?1:0)+(p.simLikes||0);}
function topReacts(p){const pool=p.funny?['haha','love','wow']:p.edu?['love','wow']:['love','haha','wow','sad'];const h=hash(p.id);const a=['paw',pool[h%pool.length]];const mine=myReact(p);if(mine&&!a.includes(mine))a.unshift(mine);return a.slice(0,3);}
function reactGlyph(k){return k==='paw'?icon('paw-print','r-paw'):`<span class="r-emo">${REACT[k].e}</span>`;}
function comments(p){return [...p.comments,...(S.extraComments[p.id]||[]),...(p.simComments||[])];}

/* ---------- Notificação em pílula (topo) e folha ---------- */
let toastT,pillQ=[],pillBusy=false;
/* toast(): confirmação curta. notify(): notificação com foto, vinda de outra pessoa. Ambas aparecem como pílula no topo. */
function toast(msg,ic='check'){showPill({html:`<span class="np-ic">${icon(ic)}</span><span class="np-t">${esc(msg)}</span>`,ms:2200});}
function notify(o){/* o:{user, text, href, photo} */const u=o.user?user(o.user):null;
 S.notifs.unshift({u:o.user||null,t:o.text,h:o.href||'',at:Date.now()});S.notifs=S.notifs.slice(0,60);save();
 showPill({html:`${u?av(u.photo,'sm',u.name):`<span class="np-ic">${icon(o.icon||'bell')}</span>`}<span class="np-t">${u?`<b>${esc(u.name.split(' ')[0])}</b> `:''}${esc(o.text)}</span>${o.photo?`<span class="np-th">${ph(o.photo,120)}</span>`:''}`,href:o.href,ms:3600});
 updateBell();}
function showPill(p){pillQ.push(p);if(!pillBusy)nextPill();}
function nextPill(){const p=pillQ.shift();const el=$('#toast');if(!p){pillBusy=false;return;}pillBusy=true;
 el.innerHTML=`<${p.href?'a':'div'} class="npill"${p.href?` href="${p.href}"`:''} role="status">${p.html}</${p.href?'a':'div'}>`;lucide.createIcons();
 clearTimeout(toastT);toastT=setTimeout(()=>{const n=$('.npill',el);n&&n.classList.add('out');setTimeout(()=>{el.innerHTML='';nextPill();},320);},p.ms||2400);}
function unreadCount(){const last=S.notifSeen||0;return S.notifs.filter(n=>n.at>last).length+(S.notifSeen?0:3);}
function chatUnread(){return typeof CHAT==='undefined'?0:CHAT.unread();}
function updateBell(){const n=unreadCount();$$('[data-act=activity]').forEach(b=>{b.querySelector('.dot')?.remove();if(n)b.insertAdjacentHTML('beforeend','<i class="dot"></i>');});
 const c=chatUnread();$$('.chat-btn').forEach(b=>{b.querySelector('.count')?.remove();if(c)b.insertAdjacentHTML('beforeend',`<i class="count">${c}</i>`);});}
function sheet(html,onMount,cls=''){const root=$('#sheet-root');root.innerHTML=`<div class="scrim" data-close></div><div class="sheet ${cls}" role="dialog" aria-modal="true"><div class="grab" data-close></div>${html}</div>`;
 lucide.createIcons();onMount&&onMount($('.sheet',root));$$('.sheet .ph img',root).forEach(img=>{if(img.complete&&img.naturalWidth)img.parentNode.classList.add('loaded')});
 const f=$('.sheet [autofocus]',root);f&&matchMedia('(hover:hover)').matches&&setTimeout(()=>f.focus(),300);document.body.style.overflow='hidden';}
function closeSheet(){const root=$('#sheet-root');if(!root.innerHTML)return;$$('.scrim,.sheet,.story-wrap',root).forEach(e=>e.classList.add('closing'));
 setTimeout(()=>{root.innerHTML='';document.body.style.overflow='';},220);}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSheet();closePicker();}if(e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();location.hash='#explore';setTimeout(()=>$('#q')?.focus(),350);}});

/* ---------- Rotas ---------- */
const TABS=[{id:'home',label:'Hoje',icon:'house'},{id:'explore',label:'Descobrir',icon:'compass'},{id:'compose',label:'Publicar',center:true},{id:'diary',label:'Diário',icon:'notebook-pen'},{id:'profile',label:'Perfil'}];
function parse(){const h=location.hash.slice(1)||'home';const i=h.indexOf('/');const page=i<0?h:h.slice(0,i),id=i<0?undefined:h.slice(i+1);return {page,id:id&&decodeURIComponent(id)};}
const TITLES={home:'Hoje',explore:'Descobrir',diary:'Diário',profile:'Perfil',settings:'Ajustes',pet:'Pet',u:'Perfil',vet:'Painel veterinário',people:'Pessoas',lost:'Pet desaparecido',chat:'Mensagens',vets:'Veterinários',videos:'Risadas',saved:'Salvos',activity:'Atividade',welcome:'Boas-vindas',accounts:'Perfis'};
const NAV={home:'home',explore:'explore',diary:'diary',profile:'profile',settings:'profile',pet:'explore',u:'explore',vet:'profile',people:'explore',lost:'home',chat:'chat',vets:'explore',videos:'explore',saved:'profile',activity:'home'};
const PUSH=['settings','pet','u','vet','people','lost','vets','videos','saved','activity'];

/* Barra superior: no celular só marca e atalhos (a navegação fica embaixo).
   No desktop a navegação vai para o topo e a barra inferior some: nada duplicado. */
function topbar(r){
 const nav=NAV[r.page]||'home',push=PUSH.includes(r.page)||(r.page==='chat'&&r.id);
 const segItems=[['home','Hoje'],['explore','Descobrir'],['diary','Diário'],['chat','Mensagens'],['profile','Perfil']],si=segItems.findIndex(s=>s[0]===nav);
 const dark=document.documentElement.dataset.theme==='dark';
 return `<header class="topbar" id="topbar"><div class="tb-side">${push?`<button class="icon-btn" data-act="back" aria-label="Voltar">${icon('chevron-left')}</button>`:''}
  <a class="wordmark" href="#home" aria-label="${BRAND.name}, início">${icon('paw-print')}<span>${BRAND.name}</span></a></div>
  <div class="tb-title" aria-hidden="true">${esc(TITLES[r.page]||'')}</div>
  <nav class="tb-nav" aria-label="Principal"><div class="seg seg--quiet" style="--n:5;--i:${Math.max(0,si)}"${si<0?' data-none':''}>${segItems.map(([id,l])=>`<a href="#${id}"${nav===id?' aria-current="page"':''}>${l}</a>`).join('')}</div></nav>
  <div class="tb-side tb-end">
   <button class="icon-btn tb-d" data-act="theme-toggle" aria-label="${dark?'Usar modo claro':'Usar modo escuro'}">${icon(dark?'sun':'moon')}</button>
   <button class="icon-btn" data-act="search" aria-label="Buscar">${icon('search')}</button>
   <a class="icon-btn chat-btn tb-m" href="#chat" aria-label="Mensagens">${icon('message-circle')}</a>
   <button class="icon-btn" data-act="activity" aria-label="Notificações">${icon('bell')}</button>
   <a class="icon-btn" href="#settings" aria-label="Ajustes"${r.page==='settings'?' aria-current="page"':''}>${icon('settings')}</a>
   <button class="btn btn--sm tb-d tb-post" data-act="compose">${icon('plus')}Publicar</button>
  </div></header>`;}
function tabbar(r){const nav=NAV[r.page]||'home',ti=TABS.findIndex(t=>t.id===nav);
 return `<nav class="tabbar" aria-label="Principal" style="--ti:${Math.max(0,ti)}" data-lens="${ti<0||ti===2?'off':'on'}"><span class="lens"></span>${TABS.map(t=>{
  if(t.center)return `<button class="center pressable" data-act="compose" aria-label="Publicar"><span>${icon('plus')}</span></button>`;
  const cur=nav===t.id?' aria-current="page"':'';
  if(t.id==='profile')return `<a class="pressable" href="#profile"${cur}>${av(USERS.me.photo,'')}<span>${t.label}</span></a>`;
  return `<a class="pressable" href="#${t.id}"${cur}>${icon(t.icon)}<span>${t.label}</span></a>`;}).join('')}</nav>`;}

/* ---------- Componentes ---------- */
function mediaEl(p,pet){
 if(p.video)return `<div class="ph vid loaded"><video src="${esc(p.video)}" ${p.poster?`poster="${esc(U(p.poster,900))}"`:''} muted loop playsinline preload="metadata" aria-label="Vídeo: ${esc(p.caption)}"></video></div>
  <button class="vid-snd" data-act="sound" aria-label="Ativar som">${icon('volume-x')}</button><span class="vid-badge">${icon('play')}Vídeo</span>`;
 return ph(p.img,1000,'',`${pet.name}, ${pet.breed}`);}
function postCard(p,i){const pet=PETS[p.pet];if(!pet)return '';const o=user(pet.owner),mine=myReact(p),saved=!!S.saved[p.id],cs=comments(p),rp=!!S.reposts[p.id];
 const prs=(p.tags||[]).map(t=>[t,PRODUCTS[t.p]]).filter(x=>x[1]);
 /* Marcações discretas: escondidas até tocar no ícone de etiqueta. */
 const tags=prs.map(([t,pr],k)=>`<button class="tag" style="left:${t.x}%;top:${t.y}%;--k:${k}" data-act="product" data-id="${pr.id}" tabindex="-1"><span class="tag-dot"></span><span class="tag-l">${esc(pr.name.split(' ').slice(0,2).join(' '))}${pr.ad?' · publi':''}</span></button>`).join('');
 const href=`#pet/${encodeURIComponent(pet.id)}`,place=S.approxLocation||!isMine(pet)?p.place:'Local oculto';
 const by=p.repostBy?user(p.repostBy):null;
 return `<article class="post reveal" data-post="${p.id}">
  ${by?`<p class="repost-line">${icon('repeat-2')}<a href="${by.id==='me'?'#profile':'#u/'+by.id}">${by.id==='me'?'Você':esc(by.name)}</a> republicou${p.repostNote?`: “${esc(p.repostNote)}”`:''}</p>`:''}
  <div class="post-h"><a href="${href}" aria-label="${esc(pet.name)}">${av(pet.photo,'',pet.name)}</a>
   <div class="grow"><div class="ph-line"><a href="${href}"><b>${esc(pet.name)}</b></a><span class="muted">${esc(pet.breed)} · ${esc(pet.age)}</span></div>
    <small><a href="${o.id==='me'?'#profile':'#u/'+o.id}" class="owner">${av(o.photo,'xs',o.name)}@${esc(o.handle)}</a><span class="sep">·</span><button class="place" data-act="place" data-id="${esc(place)}">${esc(place)}</button></small></div>
   <button class="icon-btn" data-act="more" data-id="${p.id}" aria-label="Mais opções">${icon('ellipsis')}</button></div>
  <div class="media${p.video?' is-video':''}" data-act="dbl" data-id="${p.id}">${mediaEl(p,pet)}${tags}
   ${prs.length?`<button class="tag-toggle" data-act="tags" data-id="${p.id}" aria-label="Ver ${prs.length} ${prs.length===1?'produto marcado':'produtos marcados'}">${icon('tag')}</button>`:''}</div>
  <div class="post-a">
   <button class="act react-btn pressable${mine?' on':''}" data-act="react" data-id="${p.id}" aria-haspopup="true" aria-label="${mine?`Sua reação: ${REACT[mine].label}. Trocar`:'Reagir'}">${mine&&mine!=='paw'?`<span class="r-emo big">${REACT[mine].e}</span>`:icon('paw-print')}</button>
   <button class="act pressable" data-act="comments" data-id="${p.id}" aria-label="Comentários, ${cs.length}">${icon('message-circle')}<span>${cs.length}</span></button>
   <button class="act pressable${rp?' rp':''}" data-act="repost" data-id="${p.id}" aria-label="Republicar">${icon('repeat-2')}</button>
   <button class="act pressable" data-act="share" data-id="${p.id}" aria-label="Enviar">${icon('send')}</button>
   <span class="sp"></span>
   <button class="act pressable${saved?' saved':''}" data-act="save" data-id="${p.id}" aria-pressed="${saved}" aria-label="Salvar">${icon('bookmark')}</button></div>
  <button class="react-sum" data-act="who" data-id="${p.id}"><span class="r-stack">${topReacts(p).map(reactGlyph).join('')}</span><b data-count>${fmt(likeCount(p))}</b> reações</button>
  <p class="post-c"><a href="${href}"><b>${esc(pet.name)}</b></a> ${esc(p.caption)}</p>
  ${prs.length?`<div class="prod-row">${prs.map(([,pr])=>`<button class="prod pressable" data-act="product" data-id="${pr.id}">${av(pr.img,'xs')}<span>${esc(pr.name)}</span>${pr.ad?'<em>Publi</em>':''}</button>`).join('')}</div>`:''}
  ${p.edu?`<p class="post-m">${icon('stethoscope')} Conteúdo educativo. Não substitui consulta.</p>`:''}
  ${cs.length?`<button class="post-m" data-act="comments" data-id="${p.id}">Ver ${cs.length===1?'1 comentário':`os ${cs.length} comentários`}</button>`:''}
  <p class="post-m">${p.ago<1?'agora':'há '+ago(p.ago)}</p></article>`;}
/* Escalona a entrada (Helios): injeta --i no primeiro elemento, somando ao style existente. */
const setI=(arr)=>arr.map((h,i)=>{const m=h.match(/^<\w+[^>]*>/);if(!m)return h;const tag=m[0];
 const nt=/\sstyle="/.test(tag)?tag.replace(/\sstyle="/,` style="--i:${i};`):tag.replace(/^<(\w+)/,`<$1 style="--i:${i}"`);return nt+h.slice(tag.length);}).join('');

/* ---------- Telas ---------- */
const V={};
V.home=()=>{
 const d=new Date(),dias=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],mes=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
 const stories=STORIES.map(id=>PETS[id]).filter(p=>p&&canSee(p)&&!blocked(p.species));
 const posts=visiblePosts();
 const nxt=DIARY.bento.next;
 return setI([
 `<div class="hero-h"><span class="t-eye muted">${dias[d.getDay()]} · ${d.getDate()} ${mes[d.getMonth()]}</span><h1 class="t-display">Hoje</h1></div>`,
 `<a href="#diary" class="glass-card remind pressable">${ph(P.beagle,200)}<div class="grow"><span class="t-eye muted">Lembrete · privado</span><div class="t-h3" style="margin-top:6px">${esc(nxt.title)} do Bento</div><div class="muted t-sm">${esc(nxt.when)} · ${esc(nxt.date)}</div></div>${icon('chevron-right','faint')}</a>`,
 `<div class="stories"><div class="rail">
   <button class="story" data-act="compose"><span class="s-ring add"><span class="s-img">${av(USERS.me.photo,'',USERS.me.name)}</span><i class="s-plus">${icon('plus')}</i></span><span class="s-name">Seu story</span></button>
   ${stories.map(p=>`<button class="story" data-act="story" data-id="${esc(p.id)}"><span class="s-ring${S.seenStories[p.id]?' seen':''}"><span class="s-img">${av(p.photo,'',p.name)}</span></span><span class="s-name">${esc(p.name)}</span></button>`).join('')}</div></div>`,
 S.lostAlerts&&!blocked('dog')?`<a href="#lost" class="lost-card pressable"><span class="lost-th">${ph(LOST.img,200)}<i class="pulse"></i></span><div class="grow"><span class="lost-k">${icon('radar')}Desaparecido perto de você</span>
   <b>${esc(LOST.name)}</b><span class="muted t-sm">${esc(LOST.area)} · ${esc(LOST.since)}</span></div>${icon('chevron-right','faint')}</a>`:'',
 ...posts.slice(0,FEED_PAGE).map((p,i)=>i===3?peopleRail()+postCard(p):postCard(p)),
 posts.length>FEED_PAGE?`<div id="more" class="feed-more" data-from="${FEED_PAGE}"><span class="spin"></span></div>`:''
 ].filter(Boolean));
};
const FEED_PAGE=8;
function suggestions(n=10){return Object.values(USERS).filter(u=>u.id!=='me'&&!u.bot&&!S.following['u:'+u.id]).sort((a,b)=>b.pets.length-a.pets.length||a.name.localeCompare(b.name)).slice(0,n);}
function personCard(u){const f=!!S.following['u:'+u.id],pet=u.pets.map(id=>PETS[id]).find(p=>p&&canSee(p)&&!blocked(p.species));
 return `<div class="person"><a href="#u/${u.id}" class="person-a"><span class="person-av">${av(u.photo,'lg',u.name)}${pet?`<span class="person-pet">${av(pet.photo,'sm',pet.name)}</span>`:''}</span><b>${esc(u.name.replace(/^(Dra?\.|Seu) /,''))}</b><span class="muted t-sm">${u.vet?'Veterinário(a)':u.noPet?'Sem pet, ama todos':pet?`${esc(pet.name)} · ${esc(SPECIES[pet.species].one)}`:esc(u.city)}</span></a>
  <button class="btn btn--sm ${f?'btn--secondary':''}" data-act="follow-user" data-id="${u.id}">${f?'Seguindo':'Seguir'}</button></div>`;}
function peopleRail(){const s=suggestions(12);if(!s.length)return '';return `<section class="people reveal"><div class="section-h"><h2 class="t-h3">Pessoas para conhecer</h2><a class="link t-sm" href="#people">Ver todas</a></div><div class="rail">${s.map(personCard).join('')}</div></section>`;}
function loadMore(el){const from=+el.dataset.from,posts=visiblePosts(),next=posts.slice(from,from+FEED_PAGE);
 el.insertAdjacentHTML('beforebegin',next.map(postCard).join(''));lucide.createIcons();observe();
 if(from+FEED_PAGE>=posts.length)el.remove();else el.dataset.from=from+FEED_PAGE;}
function aside(){const me=USERS.me;return `<aside class="side"><a href="#profile" class="side-me">${av(me.photo,'lg')}<div><b>${esc(me.name)}</b><span class="muted t-sm">@${esc(me.handle)}</span></div></a>
 <div class="side-h"><span class="t-eye muted">Sugestões</span><a class="link t-sm" href="#people">Ver todas</a></div>
 <div class="side-list">${suggestions(6).map(u=>{const f=!!S.following['u:'+u.id];return `<div class="row"><a href="#u/${u.id}" class="row-main">${av(u.photo,'',u.name)}<div class="grow"><b>${esc(u.name)}</b><span>@${esc(u.handle)}</span></div></a><button class="link t-sm" data-act="follow-user" data-id="${u.id}">${f?'Seguindo':'Seguir'}</button></div>`;}).join('')}</div>
 <div class="side-h"><span class="t-eye muted">Comunidades</span></div><div class="side-list">${COMMUNITIES.filter(c=>!blocked(c.sp)).slice(0,4).map(c=>`<button class="row" data-act="community" data-id="${c.id}"><span class="sq">${ph(c.img,120)}</span><div class="grow"><b>${esc(c.name)}</b><span>${c.members} membros</span></div></button>`).join('')}</div>
 <p class="muted t-sm side-foot">PetBook · demonstração. Sem venda de animais.</p></aside>`;}

V.people=()=>setI([`<div class="hero-h"><span class="t-eye muted">Comunidade</span><h1 class="t-display">Pessoas</h1></div>`,
 `<div class="people-grid">${Object.values(USERS).filter(u=>u.id!=='me'&&!u.bot).sort((a,b)=>a.name.localeCompare(b.name)).map(personCard).join('')}</div>`]);

V.lost=()=>{const o=user(LOST.owner),n=LOST.sightings.length+S.sightings.length;
 return setI([`<div class="hero-h"><span class="lost-k">${icon('radar')}Alerta ativo · ${esc(LOST.since)}</span><h1 class="t-display" style="margin-top:12px">${esc(LOST.name)}</h1><p class="muted" style="margin-top:8px">${esc(LOST.breed)} · tutor: <a class="link" href="#u/${o.id}">@${esc(o.handle)}</a></p></div>`,
 `<div class="map-wrap"><div id="lostmap" class="map" role="img" aria-label="Mapa com a área aproximada onde ${esc(LOST.name)} foi vista"></div>
   <div class="map-legend"><span><i class="lg-area"></i>Área aproximada (${LOST.radius/1000} km)</span><span><i class="lg-dot"></i>${n} avistamentos</span></div></div>`,
 `<div class="lost-actions"><button class="btn btn--secondary" data-act="sighting">${icon('eye')}Avistei</button><button class="btn" data-act="found">${icon('camera')}Estou com ele</button></div>`,
 `<div class="lost-info">${ph(LOST.img,500)}<div><p>${esc(LOST.note)}</p><p class="muted t-sm" style="margin-top:8px">O endereço do tutor nunca é exibido. A área é aproximada e o contato acontece pelo chat protegido.</p></div></div>`,
 `<div class="section"><div class="section-h"><h2 class="t-h2">Avistamentos</h2><span class="muted t-sm">toque para ver no mapa</span></div><div class="list">${[...S.sightings.map(s=>({...s,by:'me',text:'Seu avistamento',ago:'agora'})),...[...LOST.sightings].reverse()].map((s,i)=>`<button class="row" data-act="fly" data-id="${s.lat},${s.lng}">${av(user(s.by).photo,'sm')}<div class="grow"><b>${s.by==='me'?'Você':esc(user(s.by).name)}</b><span>${esc(s.text)}</span></div><span class="trail">${esc(s.ago)}</span></button>`).join('')}</div></div>`,
 `<div class="section notice">${icon('shield-alert')}<span>Encontro só em local público, com alguém de confiança. Nunca transfira dinheiro. O tutor pode pedir comprovação do vínculo antes da entrega.</span></div>`]);};

let map,mapLayer;
function initMap(){const el=$('#lostmap');if(!el||typeof L==='undefined')return;
 const dark=document.documentElement.dataset.theme==='dark';
 map=L.map(el,{zoomControl:false,attributionControl:true,scrollWheelZoom:false}).setView(LOST.center,14);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,className:'osm-tiles',attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
 L.control.zoom({position:'bottomright'}).addTo(map);
 L.circle(LOST.center,{radius:LOST.radius,color:'#D70015',weight:1,fillColor:'#D70015',fillOpacity:.08}).addTo(map);
 L.marker(LOST.center,{icon:L.divIcon({className:'',html:'<span class="map-pulse"></span>',iconSize:[18,18]})}).addTo(map).bindTooltip('Última região conhecida');
 mapLayer=L.layerGroup().addTo(map);
 [...LOST.sightings,...S.sightings.map(s=>({...s,by:'me',text:'Seu avistamento',ago:'agora'}))].forEach((s,i)=>
  L.marker([s.lat,s.lng],{icon:L.divIcon({className:'',html:`<span class="map-dot${s.by==='me'?' me':''}" style="animation-delay:${200+i*120}ms"></span>`,iconSize:[16,16]})}).addTo(mapLayer).bindPopup(`<b>${s.by==='me'?'Você':esc(user(s.by).name)}</b><br>${esc(s.text)}<br><small>${esc(s.ago)}</small>`));
 setTimeout(()=>map.invalidateSize(),60);}

V.explore=()=>{
 const sp=Object.entries(SPECIES);
 return setI([
 `<div class="hero-h"><span class="t-eye muted">Comunidade</span><h1 class="t-display">Descobrir</h1></div>`,
 `<label class="search">${icon('search')}<input id="q" class="input" placeholder="Pets, tutores, raças, lugares" autocomplete="off" aria-label="Buscar"></label>`,
 `<div class="rail" style="margin-top:16px;padding-block:2px"><button class="chip" aria-pressed="true" data-sp="all">Tudo</button>${sp.map(([k,s])=>blocked(k)?`<button class="chip off" data-act="unblock" data-id="${k}" title="Oculto por você">${icon(s.icon)}${s.label}</button>`:`<button class="chip" aria-pressed="false" data-sp="${k}">${icon(s.icon)}${s.label}</button>`).join('')}<button class="chip" data-act="other-species">${icon('plus')}Outro</button></div>`,
 peopleRail(),
 `<div id="results" class="section" style="margin-top:24px"></div>`,
 `<div class="section"><div class="section-h"><h2 class="t-h2">Comunidades</h2><span class="muted t-sm">por espécie e tema</span></div><div class="rail">${COMMUNITIES.filter(c=>!blocked(c.sp)).map(c=>`<div class="community"><button class="c-img" data-act="community" data-id="${c.id}" aria-label="${esc(c.name)}">${ph(c.img,500)}</button><div class="c-b"><button data-act="community" data-id="${c.id}"><b>${esc(c.name)}</b></button><div class="muted t-sm">${c.members} membros</div><button class="btn btn--sm ${S.joined[c.id]?'btn--secondary':''}" style="margin-top:12px" data-act="join" data-id="${c.id}">${S.joined[c.id]?'Participando':'Participar'}</button></div></div>`).join('')}</div></div>`,
 `<div class="section"><div class="section-h"><h2 class="t-h2">Encontros</h2><span class="muted t-sm">perto de você</span></div><div class="list">${EVENTS.filter(e=>e.sp==='all'||!blocked(e.sp)).map(e=>`<div class="row"><button class="row-main" data-act="event" data-id="${e.id}"><span class="sq lg">${ph(e.img,200)}</span><div class="grow"><b>${esc(e.title)}</b><span>${esc(e.when)}</span><span>${esc(e.where)} · ${e.going+(S.going[e.id]?1:0)} vão</span></div></button><button class="btn btn--sm ${S.going[e.id]?'btn--secondary':''}" data-act="going" data-id="${e.id}">${S.going[e.id]?'Vou':'Participar'}</button></div>`).join('')}</div>
   <p class="muted t-sm" style="margin:10px 4px 0">Local exibido de forma aproximada. Vacinas em dia e supervisão sempre. Compatibilidade entre pets nunca é garantida.</p></div>`,
 `<div class="section notice">${icon('shield-check')}<div><b style="color:var(--ink);font-weight:600">Aqui não se vende animal.</b> Compra, venda ou anúncio de animais vivos é proibido no PetBook. Viu algo assim? Denuncie pelo menu do post.</div></div>`
 ]);
};
function renderResults(q='',sp='all'){
 const el=$('#results');if(!el)return;q=q.trim().toLowerCase();
 const posts=visiblePosts().filter(p=>{const pet=PETS[p.pet],o=user(pet.owner);if(sp!=='all'&&pet.species!==sp)return false;if(!q)return true;
  return [pet.name,pet.breed,o.name,o.handle,p.place,p.caption].join(' ').toLowerCase().includes(q);});
 const people=q?Object.values(USERS).filter(u=>u.id!=='me'&&!u.bot&&[u.name,u.handle,u.city].join(' ').toLowerCase().includes(q)):[];
 const pets=q?Object.values(PETS).filter(p=>!isMine(p)&&canSee(p)&&!blocked(p.species)&&!p.memorial&&[p.name,p.breed].join(' ').toLowerCase().includes(q)):[];
 el.innerHTML=`${people.length||pets.length?`<div class="list" style="margin-bottom:20px">${[...pets.map(p=>`<a class="row" href="#pet/${encodeURIComponent(p.id)}">${av(p.photo)}<div class="grow"><b>${esc(p.name)}</b><span>${esc(SPECIES[p.species].one)} · ${esc(p.breed)} · @${esc(user(p.owner).handle)}</span></div><span class="trail">${icon('chevron-right')}</span></a>`),...people.map(u=>`<a class="row" href="#u/${u.id}">${av(u.photo)}<div class="grow"><b>${esc(u.name)}</b><span>@${esc(u.handle)} · ${esc(u.city)}</span></div><span class="trail">${icon('chevron-right')}</span></a>`)].join('')}</div>`:''}
 ${posts.length?`<div class="grid-m">${posts.map((p,i)=>{const pet=PETS[p.pet];const h=[260,340,300,380,280][i%5];return `<button class="tile reveal" data-act="comments" data-id="${p.id}" style="width:100%"><div class="ph loaded" style="height:${h}px"><img alt="${esc(pet.name)}" loading="lazy" onload="this.parentNode.classList.add('loaded')" src="${U(p.img,600)}"></div><span class="cap">${av(pet.photo)}${esc(pet.name)} · ${esc(pet.breed)}</span></button>`;}).join('')}</div>`
  :`<div class="card" style="text-align:center;padding:48px 24px">${icon('search-x','faint')}<p class="t-h3" style="margin-top:12px">Nada por aqui</p><p class="muted t-sm" style="margin-top:4px">Tente outra raça, nome ou lugar. Pets ocultos nunca aparecem na busca.</p></div>`}`;
 lucide.createIcons();observe();
 $$('#results .ph img').forEach(img=>{if(img.complete)img.parentNode.classList.add('loaded')});
}

let diaryPet='bento';
V.diary=()=>{
 const mine=Object.values(PETS).filter(p=>isMine(p)&&!p.memorial&&DIARY[p.id]);
 if(!DIARY[diaryPet])diaryPet='bento';
 const pet=PETS[diaryPet],D=DIARY[diaryPet],evs=[...(S.diaryExtra[diaryPet]||[]),...D.events];
 const w=D.weight,mn=Math.min(...w),mx=Math.max(...w),pts=w.map((v,i)=>[i/(w.length-1)*300,70-((v-mn)/((mx-mn)||1))*56]);
 const line='M'+pts.map(p=>p.map(n=>n.toFixed(1)).join(' ')).join(' L');
 const share=S.shares.find(s=>s.pet===diaryPet&&s.exp>Date.now());
 return setI([
 `<div class="hero-h"><span class="lockline">${icon('lock')}Privado · só você vê</span><h1 class="t-display" style="margin-top:12px">Diário</h1></div>`,
 `<div class="pet-pick">${mine.map(p=>`<button data-act="diary-pet" data-id="${p.id}" aria-pressed="${p.id===diaryPet}">${av(p.photo,'',p.name)}${esc(p.name)}</button>`).join('')}</div>`,
 `<div class="glass-card remind" style="margin-top:24px"><span style="width:44px;height:44px;border-radius:14px;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center;flex:none">${icon('syringe')}</span><div class="grow"><b class="t-h3">${esc(D.next.title)}</b><div class="muted t-sm">${esc(D.next.when)} · ${esc(D.next.date)}</div></div><button class="btn btn--sm btn--secondary" data-act="remind">Lembrar</button></div>`,
 `<div class="stats section" style="margin-top:24px"><div class="stat"><span class="t-eye muted">Peso</span><b>${String(w[w.length-1]).replace('.',',')}<small>${D.weightUnit}</small></b></div><div class="stat"><span class="t-eye muted">Idade</span><b>${esc(pet.age.split(' ')[0])}<small>${esc(pet.age.split(' ')[1]||'')}</small></b></div><div class="stat"><span class="t-eye muted">Registros</span><b>${evs.length}</b></div></div>`,
 `<div class="card" style="margin-top:12px"><div style="display:flex;justify-content:space-between;align-items:baseline"><b class="t-h3">Peso · 7 meses</b><span class="muted t-sm">${String(mn).replace('.',',')}–${String(mx).replace('.',',')} ${D.weightUnit}</span></div>
  <svg class="spark" viewBox="0 0 300 80" preserveAspectRatio="none" aria-label="Gráfico de peso"><defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".10"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path class="a" d="${line} L300 80 L0 80 Z"/><path class="l" d="${line}"/></svg></div>`,
 `<div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap"><button class="btn" data-act="add-entry">${icon('plus')}Registrar</button><button class="btn btn--secondary" data-act="share-access">${icon('qr-code')}Acesso temporário</button><button class="btn btn--secondary" data-act="export-card">${icon('file-text')}Carteirinha</button></div>`,
 share?`<div class="notice" style="margin-top:16px">${icon('timer')}<div style="flex:1">Acesso temporário ativo para <b style="color:var(--ink)">${esc(share.to)}</b> · ${esc(share.scope.join(', '))} · expira em <span data-countdown="${share.exp}"></span></div><button class="link" data-act="revoke" data-id="${share.id}">Revogar</button></div>`:'',
 `<div class="section"><div class="section-h"><h2 class="t-h2">Linha do tempo</h2><span class="muted t-sm">${esc(pet.name)}</span></div><div class="timeline">${evs.map(e=>`<div class="ev reveal" style="--c:${e.c}"><span class="dotx"><i></i></span><time>${esc(e.date)}</time><b>${esc(e.title)}</b><p>${esc(e.text)}</p></div>`).join('')}</div>
  <p class="muted t-sm" style="margin-top:8px">Os registros ajudam a conversar com o veterinário. O app não faz diagnóstico nem tira conclusões de causa e efeito.</p></div>`
 ].filter(Boolean));
};

let profileTab=0;
V.profile=()=>profilePage(USERS.me,true);
V.u=r=>{const u=USERS[r.id];if(!u||u.id==='me')return V.profile();return profilePage(u,false);};
function profilePage(u,me){
 const pets=u.pets.map(id=>PETS[id]).filter(p=>p&&(me||canSee(p))&&(me||!p.memorial)&&(me||!blocked(p.species)));
 const live=pets.filter(p=>!p.memorial),mem=pets.filter(p=>p.memorial);
 const posts=allPosts().filter(p=>u.pets.includes(p.pet)&&(me||canSee(PETS[p.pet])));
 const followers=pets.reduce((a,p)=>a+(p.followers||0),0);
 const tabs=me?['Pets','Publicações','Memórias']:['Pets','Publicações'];
 const ti=Math.min(profileTab,tabs.length-1);
 const panel=[
  `<div style="display:grid;gap:10px">${live.map(p=>`<a class="pet-card reveal" href="#pet/${encodeURIComponent(p.id)}">${ph(p.photo,200)}<div class="grow"><b>${esc(p.name)}</b><span>${esc(SPECIES[p.species].one)} · ${esc(p.breed)} · ${esc(p.age)}</span></div>${me?`<span class="badge">${icon(VIS[petVis(p)][1])}${VIS[petVis(p)][0]}</span>`:''}${icon('chevron-right','faint')}</a>`).join('')}
   ${me?`<button class="pet-card" data-act="add-pet" style="width:100%;text-align:left"><span style="width:64px;height:64px;border-radius:18px;background:var(--fill);display:grid;place-items:center;flex:none">${icon('plus')}</span><div class="grow"><b>Adicionar pet</b><span>Qualquer espécie, inclusive as que não estão na lista</span></div></button>`:''}</div>`,
  posts.length?`<div class="pgrid">${posts.map(p=>`<button data-act="comments" data-id="${p.id}">${ph(p.img,400)}</button>`).join('')}</div>`:`<p class="muted">Nenhuma publicação ainda.</p>`,
  `<div style="display:grid;gap:10px">${mem.map(p=>`<a class="pet-card memorial" href="#pet/${encodeURIComponent(p.id)}">${ph(p.photo,200)}<div class="grow"><b>${esc(p.name)}</b><span>${esc(p.breed)} · ${esc(p.age)}</span></div><span class="badge badge--kibble">${icon('heart')}Em memória</span></a>`).join('')}<p class="muted t-sm" style="margin:4px">Memoriais guardam fotos, histórias e o diário. Data e causa são opcionais e nunca aparecem sem você escolher.</p></div>`
 ][ti];
 return setI([
 `<div class="cover">${ph(u.cover,1400)}</div>`,
 `<div class="p-head">${av(u.photo,'xl',u.name)}<div style="display:flex;gap:8px;margin-bottom:6px">${me?`<button class="btn btn--sm btn--secondary" data-act="preview-visitor">${icon('eye')}Ver como visitante</button>`:`<button class="btn btn--sm ${S.following['u:'+u.id]?'btn--secondary':''}" data-act="follow-user" data-id="${u.id}">${S.following['u:'+u.id]?'Seguindo':'Seguir'}</button><button class="btn btn--sm btn--secondary" data-act="message" aria-label="Mensagem">${icon('mail')}</button>`}</div></div>`,
 `<div class="p-name"><h1 class="t-h1">${esc(u.name)} ${u.vet?`<span class="badge badge--ok" style="vertical-align:middle">${icon('badge-check')}CRMV verificado</span>`:''}</h1><p class="muted" style="margin-top:4px">@${esc(u.handle)} · ${esc(u.city)}</p><p style="margin-top:12px;max-width:52ch">${esc(u.bio)}</p>
  ${u.vet?`<p class="muted t-sm" style="margin-top:8px">${esc(u.vet.area)} · ${esc(u.vet.crmv)}. O selo confirma o registro, não garante resultado.</p>`:''}</div>`,
 `<div class="p-stats">${(me?S.showPetCount:true)?`<div><b>${live.length}</b><span>pets</span></div>`:''}<div><b>${fmt(followers)}</b><span>seguidores</span></div><div><b>${me?Object.keys(S.following).length:fmt(180+u.name.length*7)}</b><span>seguindo</span></div></div>`,
 `<div class="section" style="margin-top:32px"><div class="seg seg--block" style="--n:${tabs.length};--i:${ti};margin-bottom:20px">${tabs.map((t,i)=>`<button data-act="ptab" data-id="${i}" aria-selected="${i===ti}">${t}</button>`).join('')}</div>${panel}</div>`
 ]);
}

V.pet=r=>{const p=PETS[r.id];
 if(!p||!canSee(p)||(blocked(p.species)&&!isMine(p)))return setI([`<div class="card" style="margin-top:48px;text-align:center;padding:48px">${icon('eye-off','faint')}<p class="t-h3" style="margin-top:12px">Perfil indisponível</p><p class="muted t-sm">Este perfil não existe ou não está visível para você.</p></div>`]);
 const o=user(p.owner),posts=allPosts().filter(x=>x.pet===p.id),f=!!S.following[p.id];
 return setI([
 `<div class="media ${p.memorial?'mem':''}" style="aspect-ratio:1/1;margin-top:8px">${ph(p.photo,1200,'',p.name)}${p.memorial?`<span class="tag" style="left:16px;top:16px">${icon('heart')}Em memória</span>`:''}</div>`,
 `<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-top:24px"><div><h1 class="t-display" style="font-size:clamp(40px,8vw,64px)">${esc(p.name)}</h1><p class="muted" style="margin-top:8px">${esc(SPECIES[p.species].one)} · ${esc(p.breed)} · ${esc(p.age)} · ${esc(p.sex)}</p></div>
  ${isMine(p)?`<span class="badge">${icon(VIS[petVis(p)][1])}${VIS[petVis(p)][0]}</span>`:p.memorial?'':`<button class="btn ${f?'btn--secondary':''}" data-act="follow" data-id="${esc(p.id)}">${f?'Seguindo':'Seguir'}</button>`}</div>`,
 `<p style="margin-top:16px;max-width:52ch">${esc(p.bio)}</p>`,
 `<div class="chips" style="margin-top:16px">${p.traits.map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div>`,
 `<a class="row card" href="#u/${o.id}" style="margin-top:24px;padding:12px 16px">${av(o.photo)}<div class="grow"><b>${esc(o.name)}</b><span>Tutor(a) · @${esc(o.handle)}</span></div><span class="trail">${icon('chevron-right')}</span></a>`,
 `<div class="p-stats"><div><b>${fmt(p.followers+(f?1:0))}</b><span>seguidores</span></div><div><b>${posts.length}</b><span>publicações</span></div></div>`,
 posts.length?`<div class="section" style="margin-top:32px"><div class="pgrid">${posts.map(x=>`<button data-act="comments" data-id="${x.id}">${ph(x.img,400)}</button>`).join('')}</div></div>`:'',
 isMine(p)&&!p.memorial?`<button class="btn btn--secondary btn--block" style="margin-top:24px" data-act="memorialize" data-id="${p.id}">${icon('heart')}Transformar em memorial</button>`:''
 ].filter(Boolean));
};

V.settings=()=>{
 const myPets=Object.values(PETS).filter(isMine);
 const sw=(k,label,sub,ic,col)=>`<div class="row"><span class="ico" style="background:${col}">${icon(ic)}</span><div class="grow"><b>${label}</b>${sub?`<span>${sub}</span>`:''}</div><button class="switch" role="switch" aria-checked="${!!S[k]}" data-act="toggle" data-id="${k}" aria-label="${label}"></button></div>`;
 const th=['light','dark','system'].indexOf(S.theme);
 return setI([
 `<div class="hero-h"><h1 class="t-display">Ajustes</h1></div>`,
 `<a class="list row" href="#profile" style="padding:14px 16px">${av(USERS.me.photo,'lg')}<div class="grow"><b class="t-h3">${esc(USERS.me.name)}</b><span>@${esc(USERS.me.handle)} · Conta, senha e sessões</span></div><span class="trail">${icon('chevron-right')}</span></a>`,
 `<div class="set-group"><h3>Privacidade</h3><div class="list">
  ${sw('profilePublic','Perfil público','Visitantes veem seu perfil e pets públicos','globe','#0071E3')}
  ${sw('showPetCount','Mostrar quantidade de pets','Pets ocultos nunca entram na contagem','hash','#5E5CE6')}
  ${sw('approxLocation','Local aproximado nos posts','Bairro ou parque, nunca endereço','map-pin','#34C759')}
  <button class="row" data-act="preview-visitor"><span class="ico" style="background:#8E8E93">${icon('eye')}</span><div class="grow"><b>Ver como visitante</b><span>Confira o que outras pessoas veem</span></div><span class="trail">${icon('chevron-right')}</span></button>
  <button class="row" data-act="access-log"><span class="ico" style="background:#FF9F0A">${icon('history')}</span><div class="grow"><b>Acessos a dados sensíveis</b><span>Quem viu o diário e quando</span></div><span class="trail">${icon('chevron-right')}</span></button></div></div>`,
 `<div class="set-group"><h3>Visibilidade de cada pet</h3><div class="list">${myPets.map(p=>`<button class="row" data-act="cycle-vis" data-id="${p.id}">${av(p.photo,'sm',p.name)}<div class="grow"><b>${esc(p.name)}${p.memorial?' · memorial':''}</b><span>${esc(p.breed)}</span></div><span class="vis">${icon(VIS[petVis(p)][1])}${VIS[petVis(p)][0]}</span></button>`).join('')}</div>
  <p>Toque para alternar. Um pet em "Somente eu" não aparece em busca, sugestões, marcações, notificações, contagens nem na API.</p></div>`,
 `<div class="set-group"><h3>Espécies ocultas</h3><div class="card" style="padding:16px"><div class="chips">${Object.entries(SPECIES).map(([k,s])=>`<button class="chip ${blocked(k)?'off':''}" aria-pressed="false" data-act="block" data-id="${k}">${icon(s.icon)}${s.label}</button>`).join('')}</div></div>
  <p>Riscadas ficam fora do feed, das miniaturas, das recomendações e das notificações. Ideal para quem tem fobia.</p></div>`,
 `<div class="set-group"><h3>Notificações</h3><div class="list">
  ${sw('lostAlerts','Pets desaparecidos perto de mim','Usa só sua região aproximada','radar','#FF3B30')}
  ${sw('vaccineReminders','Lembretes de vacinas e cuidados','','syringe','#0071E3')}
  ${sw('newFollowers','Novos seguidores','','user-plus','#5E5CE6')}</div></div>`,
 `<div class="set-group"><h3>Aparência</h3><div class="card" style="padding:12px"><div class="seg seg--block" style="--n:3;--i:${Math.max(0,th)}"><button data-act="theme" data-id="light" aria-selected="${S.theme==='light'}">Claro</button><button data-act="theme" data-id="dark" aria-selected="${S.theme==='dark'}">Escuro</button><button data-act="theme" data-id="system" aria-selected="${S.theme==='system'}">Automático</button></div></div></div>`,
 `<div class="set-group"><h3>Profissional</h3><div class="list"><a class="row" href="#vet"><span class="ico" style="background:#248A3D">${icon('stethoscope')}</span><div class="grow"><b>Painel veterinário</b><span>Demonstração · pedidos de ajuda compartilhados por tutores</span></div><span class="trail">${icon('chevron-right')}</span></a></div></div>`,
 `<div class="set-group"><h3>Seus dados (LGPD)</h3><div class="list">
  <button class="row" data-act="export"><span class="ico" style="background:#8E8E93">${icon('download')}</span><div class="grow"><b>Exportar meus dados</b><span>Arquivo JSON com tudo deste aparelho</span></div></button>
  <button class="row" data-act="reset"><span class="ico" style="background:#FF3B30">${icon('trash-2')}</span><div class="grow"><b style="color:var(--danger)">Apagar dados da demonstração</b><span>Volta ao estado inicial</span></div></button></div></div>`,
 `<p class="muted t-sm" style="text-align:center;margin-top:40px">PetBook · demonstração v0.2<br>Fotos: Unsplash. Pessoas, marcas e lojas são fictícias.</p>`
 ]);
};

V.vet=()=>{
 const topics=['Todos','Oftalmologia','Dermatologia','Comportamento'];const t=V.vet.t||'Todos';
 const list=VET_REQUESTS.filter(r=>t==='Todos'||r.topic===t);
 return setI([
 `<div class="hero-h"><span class="badge badge--ok">${icon('badge-check')}Modo demonstração</span><h1 class="t-display" style="margin-top:14px">Pedidos de ajuda</h1></div>`,
 `<p class="muted" style="max-width:56ch">Só aparecem pedidos que tutores publicaram por vontade própria. Nada de prontuário ou dado privado. Orientação pública é educativa; atendimento é em canal próprio, com consentimento.</p>`,
 `<div class="chips" style="margin-top:20px">${topics.map(x=>`<button class="chip" aria-pressed="${x===t}" data-act="vet-topic" data-id="${x}">${x}</button>`).join('')}</div>`,
 `<div class="list" style="margin-top:20px">${list.map(r=>{const pet=PETS[r.pet],o=user(r.from);return `<div class="row" style="align-items:flex-start;padding:16px">${av(pet.photo)}<div class="grow"><span class="badge" style="margin-bottom:6px">${esc(r.topic)}</span><b style="white-space:normal">${esc(r.title)}</b><span>${esc(pet.name)} · ${esc(pet.breed)} · ${esc(r.area)} · há ${esc(r.ago)}</span></div><button class="btn btn--sm btn--secondary" data-act="vet-reply" data-id="${r.id}">Orientar</button></div>`;}).join('')||'<p class="row muted">Nenhum pedido neste tema.</p>'}</div>`
 ]);
};

/* ---------- Render ---------- */
function render(){
 const r=parse();if(r.page==='compose'){location.hash='#home';return;}
 const view=(V[r.page]||V.home)(r);
 applyTheme();
 if(map){map.remove();map=null;}
 const side=r.page==='home'||!V[r.page]?aside():'';
 $('#app').innerHTML=`${topbar(r)}<div class="layout${side?' has-side':''}"><main id="main" class="view">${view}</main>${side}</div>${tabbar(r)}<div class="fade-b" aria-hidden="true"></div>`;
 document.title=(TITLES[r.page]?TITLES[r.page]+' · ':'')+'PetBook';
 lucide.createIcons();
 $$('.ph img').forEach(img=>{if(img.complete&&img.naturalWidth)img.parentNode.classList.add('loaded')});
 if(r.page==='explore')renderResults();
 if(r.page==='lost')initMap();
 observe();onScroll();tick();
}
function applyTheme(){const t=S.theme==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):S.theme;
 document.documentElement.dataset.theme=t;const m=$('meta[name=theme-color]');m&&m.setAttribute('content',t==='dark'?'#000000':'#FFFFFF');}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(S.theme==='system')rerender();});
let io,moreIO;
function observe(){io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -6% 0px'});
 $$('.reveal:not(.in)').forEach(el=>io.observe(el));$$('.spark').forEach(el=>requestAnimationFrame(()=>setTimeout(()=>el.classList.add('in'),250)));
 moreIO=moreIO||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)loadMore(e.target);}),{rootMargin:'800px 0px'});
 const m=$('#more');if(m){moreIO.disconnect();moreIO.observe(m);}}
function onScroll(){$('#topbar')?.classList.toggle('scrolled',scrollY>8);}
addEventListener('scroll',onScroll,{passive:true});
function tick(){$$('[data-countdown]').forEach(el=>{const s=Math.max(0,Math.round((+el.dataset.countdown-Date.now())/1000));el.textContent=s>3600?`${Math.floor(s/3600)} h ${Math.floor(s%3600/60)} min`:`${Math.floor(s/60)} min ${String(s%60).padStart(2,'0')} s`;});}
setInterval(tick,1000);
function go(){const doc=document;const run=()=>{render();scrollTo({top:0});};
 if(doc.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches)doc.startViewTransition(run);else run();}
addEventListener('hashchange',()=>{closeSheet();go();});
function rerender(){const y=scrollY;render();scrollTo({top:y});}

/* ---------- Folhas específicas ---------- */
function postSheet(id){const p=allPosts().find(x=>x.id===id);if(!p)return;const pet=PETS[p.pet];
 const list=()=>comments(p).map(([u,t])=>{const x=user(u),h=x.id==='me'?'#profile':`#u/${x.id}`;return `<div class="row" style="padding:8px 0;min-height:0;align-items:flex-start"><a href="${h}">${av(x.photo,'sm',x.name)}</a><div class="grow"><a href="${h}"><b style="font-size:14px">${esc(x.handle)}</b></a><span style="color:var(--ink-2);white-space:normal">${esc(t)}</span></div></div>`;}).join('')||'<p class="muted" style="padding:12px 0">Seja o primeiro a comentar.</p>';
 const o=user(pet.owner),mine=myReact(p);
 sheet(`<div class="sheet-media">${ph(p.img,1000,'',pet.name)}</div>
  <div class="post-h" style="margin-top:14px"><a href="#pet/${encodeURIComponent(pet.id)}">${av(pet.photo,'',pet.name)}</a><div class="grow"><div class="ph-line"><a href="#pet/${encodeURIComponent(pet.id)}"><b>${esc(pet.name)}</b></a><span class="muted">${esc(pet.breed)}</span></div><small><a class="owner" href="#u/${o.id}">${av(o.photo,'xs')}@${esc(o.handle)}</a><span class="sep">·</span>${esc(p.place)}</small></div>
   <button class="act-lg react-btn${mine?' on':''}" data-act="react" data-id="${p.id}" aria-label="Reagir">${mine&&mine!=='paw'?`<span class="r-emo">${REACT[mine].e}</span>`:icon('paw-print')}<span data-count>${fmt(likeCount(p))}</span></button></div>
  <p style="margin:16px 0 8px">${esc(p.caption)}</p><div id="clist" style="max-height:40vh;overflow:auto">${list()}</div>
  <form id="cform" style="display:flex;gap:8px;margin-top:12px">${av(USERS.me.photo,'sm')}<input class="input" name="c" placeholder="Comente com carinho…" autofocus maxlength="300" style="border-radius:999px"><button class="btn btn--accent btn--sm" aria-label="Enviar">${icon('arrow-up')}</button></form>`,
  el=>{$('#cform',el).onsubmit=e=>{e.preventDefault();const v=e.target.c.value.trim();if(!v)return;(S.extraComments[id]=S.extraComments[id]||[]).push(['me',v]);save();e.target.c.value='';$('#clist',el).innerHTML=list();lucide.createIcons();$$(`.post [data-act=comments][data-id="${id}"] span`).forEach(s=>s.textContent=comments(p).length);};});}
function rerenderSoft(){const y=scrollY;const r=parse();if(['home','explore','pet','profile','u'].includes(r.page)){render();scrollTo({top:y});}}
function productSheet(id){const p=PRODUCTS[id];
 sheet(`<div style="border-radius:22px;overflow:hidden;aspect-ratio:16/10">${ph(p.img,900)}</div>
  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-top:18px"><div><span class="t-eye muted">${esc(p.brand)} · ${esc(p.cat)}</span><h2 class="t-h2" style="margin-top:8px">${esc(p.name)}</h2></div>${p.ad?`<span class="badge badge--kibble">Publicidade</span>`:`<span class="badge">Marcado pelo tutor</span>`}</div>
  <p class="t-h3" style="margin-top:12px">${esc(p.price)} <span class="muted t-sm" style="font-weight:400">em ${esc(p.store)}</span></p>
  ${p.note?`<div class="notice" style="margin-top:14px">${icon('info')}<span>${esc(p.note)}</span></div>`:''}
  <div style="display:flex;gap:8px;margin-top:18px"><button class="btn btn--block" data-act="buy">${icon('external-link')}Ver na loja</button><button class="btn btn--secondary" data-act="toast" data-msg="Produto salvo">${icon('bookmark')}</button></div>
  <p class="muted t-sm" style="margin-top:12px;text-align:center">Preço ilustrativo. Integrações com lojas parceiras só quando autorizadas.</p>`);}
/* Reduz a foto enviada (máx. 1080 px, JPEG) para caber no armazenamento do navegador. */
function readImage(file,max=1080,q=.82){return new Promise((res,rej)=>{if(!file||!/^image\//.test(file.type)){rej(new Error('tipo'));return;}
 const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',q));};img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('img'));};img.src=url;});}
function composeSheet(preset){const mine=Object.values(PETS).filter(p=>isMine(p)&&!p.memorial);
 if(!mine.length){sheet(`<h2 class="t-h2">Antes de publicar</h2><p class="muted" style="margin-top:8px">Publicações aparecem no perfil de um pet. Cadastre o seu, de qualquer espécie, ou só acompanhe a comunidade.</p><button class="btn btn--block" style="margin-top:16px" data-act="add-pet">${icon('plus')}Adicionar pet</button>`);return;}
 const SAMPLES={dog:[P.beagle,P.goldenPup2,P.dogToy,P.dachs,P.pupBlue,P.corgi,P.whiteDog,P.cavalier],cat:[P.catBW,P.catLay,P.tabby,P.catGrey,P.catBlanket,P.catOrange2,P.kittens,P.catPaw],bird:[P.parakeet,P.canary,P.conure],fish:[P.goldfish,P.clown,P.clownAnem],rabbit:[P.rabbitW,P.rabbitLop],rodent:[P.hamster,P.guinea],reptile:[P.iguana,P.tortoise],snake:[P.python],amphibian:[P.frog],farm:[P.horseW,P.horse,P.pig]};
 const imgsFor=id=>SAMPLES[PETS[id]?.species]||[P.paw,P.beagle,P.catBW];let imgs=imgsFor(mine[0].id);
 let st={pet:mine[0].id,img:preset||null,vis:'public'};
 const sel=x=>x?'0 0 0 2px var(--bg),0 0 0 4px var(--accent)':'none';
 sheet(`<h2 class="t-h2">Nova publicação</h2>
  <label class="upload" id="up"><input type="file" accept="image/*" id="file" hidden><span class="up-empty">${icon('image-plus')}<b>Escolher foto</b><span class="muted t-sm">Da galeria ou da câmera</span></span><img id="prev" alt="Prévia da foto" hidden></label>
  <p class="t-eye muted" style="margin:16px 0 10px">Ou use uma foto de exemplo</p>
  <div class="rail thumbs">${imgs.map(im=>`<button data-img="${im}" aria-label="Foto de exemplo">${ph(im,200)}</button>`).join('')}</div>
  <p class="t-eye muted" style="margin:18px 0 10px">Quem aparece?</p><div class="pet-pick">${mine.map((p,i)=>`<button data-pick="${p.id}" aria-pressed="${i===0}">${av(p.photo)}${esc(p.name)}</button>`).join('')}</div>
  <textarea id="cap" class="input" rows="3" placeholder="Conte a história…" style="height:auto;padding:12px 16px;margin-top:16px;resize:none"></textarea>
  <div class="two"><input id="place" class="input" placeholder="Local aproximado" value="${esc(S.profile?.city||'Pinheiros, SP')}"><select id="tag" class="input"><option value="">Marcar produto</option>${Object.values(PRODUCTS).map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></div>
  <div class="seg seg--block" style="--n:3;--i:0;margin-top:14px" id="vseg">${Object.entries(VIS).map(([k,[l]],i)=>`<button data-vis="${k}" aria-selected="${i===0}">${l}</button>`).join('')}</div>
  <button class="btn btn--accent btn--block" style="margin-top:18px" id="pub" disabled>Publicar</button>
  <p class="muted t-sm" style="text-align:center;margin-top:10px">Anúncio de venda de animais é proibido e removido.</p>`,el=>{
  const setImg=src=>{st.img=src;const pv=$('#prev',el);pv.src=U(src,1000);pv.hidden=false;$('.up-empty',el).hidden=true;$('#up',el).classList.add('has');$('#pub',el).disabled=false;
   $$('[data-img]',el).forEach(x=>x.style.boxShadow=sel(x.dataset.img===src));};
  if(preset)setImg(preset);
  $('#file',el).addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;$('#up',el).classList.add('busy');
   try{setImg(await readImage(f));}catch(err){toast('Não deu para abrir esta imagem','image-off');}finally{$('#up',el).classList.remove('busy');}});
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
   if(b.dataset.pick){st.pet=b.dataset.pick;$$('[data-pick]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));imgs=imgsFor(st.pet);$('.thumbs',el).innerHTML=imgs.map(im=>`<button data-img="${im}" aria-label="Foto de exemplo">${ph(im,200)}</button>`).join('');}
   if(b.dataset.img)setImg(b.dataset.img);
   if(b.dataset.vis){st.vis=b.dataset.vis;const i=Object.keys(VIS).indexOf(st.vis);$('#vseg',el).style.setProperty('--i',i);$$('[data-vis]',el).forEach(x=>x.setAttribute('aria-selected',x===b));}
   if(b.id==='pub'){if(!st.img){toast('Escolha uma foto','image');return;}const cap=$('#cap',el).value.trim()||'Momento do dia.';
    if(/\b(vend[eo]|vendo|à venda|vende-se|filhotes? (à|a) venda|R\$\s?\d)/i.test(cap)){toast('Venda de animais não é permitida','shield-alert');return;}
    const tag=$('#tag',el).value,post={id:'m'+Date.now(),pet:st.pet,img:st.img,place:$('#place',el).value||'Local oculto',ago:0,likes:0,caption:cap,tags:tag?[{p:tag,x:50,y:72}]:[],comments:[],vis:st.vis,mine:true,at:Date.now()};
    S.myPosts.unshift(post);if(!save()){S.myPosts.shift();return;}
    closeSheet();if(parse().page!=='home')location.hash='#home';else setTimeout(rerender,240);toast('Publicado');
    if(st.vis!=='private')setTimeout(()=>simulateEngagement(post.id),1800);}
  });});}

/* Simula a comunidade reagindo à sua foto: reações sobem e chegam notificações em pílula. */
const SIM_TEXT=['Que fofura!','Morri de rir 😂','Que foto linda','Quero apertar','Esse olhar!','Melhor post do dia','Manda beijo pra ele(a)','Socorro, que lindo'];
function simulateEngagement(id){const post=S.myPosts.find(p=>p.id===id);if(!post)return;const pet=PETS[post.pet];
 const people=Object.values(USERS).filter(u=>u.id!=='me'&&!u.bot).sort(()=>Math.random()-.5).slice(0,9);const kinds=['love','haha','paw','wow','love','paw'];let i=0;
 const step=()=>{const p=S.myPosts.find(x=>x.id===id);if(!p||i>=people.length)return;const u=people[i],k=kinds[i%kinds.length];
  p.simLikes=(p.simLikes||0)+1+Math.floor(Math.random()*4);
  if(i%3===2){p.simComments=[...(p.simComments||[]),[u.id,SIM_TEXT[i%SIM_TEXT.length]]];notify({user:u.id,text:`comentou na foto de ${pet.name}: ${SIM_TEXT[i%SIM_TEXT.length]}`,href:`#post/${id}`,photo:p.img});}
  else notify({user:u.id,text:`reagiu ${k==='paw'?'com uma patinha':REACT[k].e} à foto de ${pet.name}`,href:`#post/${id}`,photo:p.img});
  save();$$(`[data-post="${id}"] [data-count]`).forEach(x=>x.textContent=fmt(likeCount(p)));
  $$(`[data-post="${id}"] [data-act=comments] span`).forEach(x=>x.textContent=comments(p).length);
  i++;setTimeout(step,2200+Math.random()*2600);};
 step();}

/* Stories: todos em sequência; toque à direita avança, à esquerda volta, segurar pausa. */
function storyView(id){const list=STORIES.map(s=>PETS[s]).filter(p=>p&&canSee(p)&&!blocked(p.species));let idx=Math.max(0,list.findIndex(p=>p.id===id));
 const root=$('#sheet-root');document.body.style.overflow='hidden';let t0,raf,paused=false,elapsed=0;const DUR=5000;
 const show=()=>{const p=list[idx];if(!p){end();return;}S.seenStories[p.id]=1;save();const post=allPosts().find(x=>x.pet===p.id);
  root.innerHTML=`<div class="scrim story-scrim" data-close></div><div class="story-wrap"><div class="story-card">${ph(post?post.img:p.photo,900,'',p.name)}
   <div class="story-bars">${list.map((_,k)=>`<i><b style="width:${k<idx?100:0}%"></b></i>`).join('')}</div>
   <div class="story-top"><a href="#pet/${encodeURIComponent(p.id)}" class="story-who">${av(p.photo,'sm',p.name)}<b>${esc(p.name)}</b><span>${esc(p.breed)} · ${esc(p.age)}</span></a><button data-close class="story-x" aria-label="Fechar">${icon('x')}</button></div>
   <button class="story-nav prev" aria-label="Anterior"></button><button class="story-nav next" aria-label="Próximo"></button>
   ${post?`<p class="story-cap">${esc(post.caption)}</p>`:''}
   <div class="story-reply"><input class="input" placeholder="Responder para ${esc(user(p.owner).name.split(' ')[0])}…" aria-label="Responder"><button class="story-react" data-sr="love" aria-label="Amei">😍</button><button class="story-react" data-sr="haha" aria-label="Rindo">😂</button></div></div></div>`;
  lucide.createIcons();$$('.ph img',root).forEach(img=>{if(img.complete)img.parentNode.classList.add('loaded')});
  elapsed=0;t0=performance.now();cancelAnimationFrame(raf);tick();
  const card=$('.story-card',root),inp=$('.story-reply input',root);
  $('.prev',root).onclick=()=>{idx=Math.max(0,idx-1);show();};$('.next',root).onclick=()=>{idx++;show();};
  card.addEventListener('pointerdown',e=>{if(e.target.closest('input,button:not(.story-nav),a'))return;paused=true;});
  card.addEventListener('pointerup',()=>{if(paused){paused=false;t0=performance.now()-elapsed;}});
  inp.addEventListener('focus',()=>{paused=true;});inp.addEventListener('blur',()=>{paused=false;t0=performance.now()-elapsed;});
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&inp.value.trim()){const o=p.owner;if(typeof CHAT!=='undefined'&&o!=='me')CHAT.send(o,`Respondeu ao story de ${p.name}: ${inp.value.trim()}`);inp.value='';inp.blur();toast('Resposta enviada','send');}});
  $$('[data-sr]',root).forEach(b=>b.onclick=()=>{b.classList.add('pop');toast(`Você reagiu ${REACT[b.dataset.sr].e} ao story`,'heart');setTimeout(()=>{idx++;show();},500);});};
 const tick=()=>{raf=requestAnimationFrame(()=>{if(!$('.story-card',root)){cancelAnimationFrame(raf);return;}if(!paused)elapsed=performance.now()-t0;const bar=$$('.story-bars i b',root)[idx];if(bar)bar.style.width=Math.min(100,elapsed/DUR*100)+'%';if(elapsed>=DUR){idx++;show();}else tick();});};
 const end=()=>{cancelAnimationFrame(raf);root.innerHTML='';document.body.style.overflow='';rerender();};
 show();}
function lostSheet(){const sg=S.sightings.length;
 sheet(`<div style="border-radius:22px;overflow:hidden;aspect-ratio:4/3">${ph(LOST.img,900)}</div>
  <span class="badge" style="margin-top:16px;background:rgba(215,0,21,.08);color:var(--danger)">${icon('radar')}Desaparecido ${esc(LOST.since)}</span>
  <h2 class="t-h2" style="margin-top:10px">${esc(LOST.name)}</h2><p class="muted">${esc(LOST.breed)}</p>
  <div class="card" style="margin-top:14px;padding:0;overflow:hidden"><div style="height:150px;position:relative;background:repeating-linear-gradient(0deg,transparent 0 23px,var(--hair) 23px 24px),repeating-linear-gradient(90deg,transparent 0 23px,var(--hair) 23px 24px),var(--card)">
   <span style="position:absolute;left:50%;top:50%;width:140px;height:140px;transform:translate(-50%,-50%);border-radius:50%;background:rgba(215,0,21,.08);box-shadow:inset 0 0 0 1px rgba(215,0,21,.25)"></span>
   ${S.sightings.map((s,i)=>`<span style="position:absolute;left:${40+i*9}%;top:${38+i*7}%;width:10px;height:10px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)"></span>`).join('')}</div>
   <p class="muted t-sm" style="padding:10px 14px">${esc(LOST.area)} · ${sg} avistamento${sg===1?'':'s'} seu${sg===1?'':'s'}</p></div>
  <p style="margin-top:12px">${esc(LOST.note)}</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px"><button class="btn btn--secondary" data-act="sighting">${icon('eye')}Avistei</button><button class="btn" data-act="found">${icon('camera')}Estou com ele</button></div>
  <div class="notice" style="margin-top:14px">${icon('shield-alert')}<span>Combine entregas em local público, leve alguém junto e nunca transfira dinheiro. O tutor pode pedir comprovação do vínculo.</span></div>`);}
function foundSheet(){sheet(`<h2 class="t-h2">Estou com o animal</h2><p class="muted t-sm" style="margin-top:6px">Para proteger o tutor, a foto precisa ser tirada agora pela câmera do app. Fotos da galeria não são aceitas neste fluxo.</p>
  <div style="margin-top:16px;border-radius:22px;aspect-ratio:3/4;background:#111;position:relative;display:grid;place-items:center;color:#fff;overflow:hidden">
   <div style="position:absolute;inset:18%;border:1.5px dashed rgba(255,255,255,.5);border-radius:24px"></div>
   <div style="position:absolute;top:16px;left:0;right:0;text-align:center;font-size:13px;opacity:.8">Desafio: mostre a coleira e faça um sinal de joinha</div>
   ${icon('camera')}</div>
  <button class="btn btn--accent btn--block" style="margin-top:14px" data-act="capture">${icon('aperture')}Capturar agora</button>
  <p class="muted t-sm" style="text-align:center;margin-top:10px">A foto passa por verificação de duplicatas e revisão. Isso ajuda, mas não garante autenticidade.</p>`);}
function shareSheet(){let scope=['Vacinas'],hrs=24;const all=['Vacinas','Alergias','Medicações','Consultas','Peso','Instruções de cuidado'];
 sheet(`<h2 class="t-h2">Acesso temporário</h2><p class="muted t-sm" style="margin-top:6px">Compartilhe só o necessário, por tempo limitado. Você pode revogar quando quiser.</p>
  <input id="to" class="input" style="margin-top:16px" placeholder="Para quem? Ex.: Dra. Paula, pet sitter" value="Dra. Paula">
  <p class="t-eye muted" style="margin:18px 0 10px">O que compartilhar</p><div class="chips" id="scope">${all.map(a=>`<button class="chip" aria-pressed="${scope.includes(a)}" data-s="${a}">${a}</button>`).join('')}</div>
  <p class="t-eye muted" style="margin:18px 0 10px">Expira em</p><div class="seg seg--block" style="--n:3;--i:1" id="hseg"><button data-h="1">1 hora</button><button data-h="24" aria-selected="true">24 horas</button><button data-h="168">7 dias</button></div>
  <button class="btn btn--block" style="margin-top:18px" id="gen">${icon('qr-code')}Gerar link e QR</button><div id="out"></div>`,el=>{
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
   if(b.dataset.s){const s=b.dataset.s;scope=scope.includes(s)?scope.filter(x=>x!==s):[...scope,s];b.setAttribute('aria-pressed',scope.includes(s));}
   if(b.dataset.h){hrs=+b.dataset.h;$('#hseg',el).style.setProperty('--i',[1,24,168].indexOf(hrs));$$('[data-h]',el).forEach(x=>x.setAttribute('aria-selected',x===b));}
   if(b.id==='gen'){if(!scope.length){toast('Escolha ao menos um item','info');return;}const sh={id:'s'+Date.now(),pet:diaryPet,to:$('#to',el).value||'Convidado',scope,exp:Date.now()+hrs*3600e3};S.shares=S.shares.filter(x=>x.pet!==diaryPet);S.shares.push(sh);save();
    const code=Math.random().toString(36).slice(2,10);
    $('#out',el).innerHTML=`<div class="card" style="margin-top:16px;display:flex;gap:16px;align-items:center"><svg width="88" height="88" viewBox="0 0 11 11" style="flex:none;border-radius:8px;background:#fff;padding:6px">${Array.from({length:121},(_,i)=>((i*7+code.charCodeAt(i%8))%3===0||[0,1,2,11,13,22,23,24,8,9,10,19,21,30,31,32,88,89,90,99,101,110,111,112].includes(i))?`<rect x="${i%11}" y="${Math.floor(i/11)}" width="1" height="1" fill="#111"/>`:'').join('')}</svg><div style="min-width:0"><b>Link pronto</b><p class="muted t-sm" style="word-break:break-all">petbook.app/a/${code}</p><p class="muted t-sm">Somente leitura · ${scope.length} ${scope.length===1?'item':'itens'}</p></div></div>`;
    toast('Acesso criado');setTimeout(()=>{if(parse().page==='diary')rerender();},10);}
  });});}
function entrySheet(){const types=[['sintoma','Sintoma','#B8834A'],['vacina','Vacina','#0071E3'],['consulta','Consulta','#6E6E73'],['alimento','Alimento','#B8834A'],['peso','Peso','#248A3D']];let t=types[0];
 sheet(`<h2 class="t-h2">Novo registro</h2><div class="chips" style="margin-top:14px" id="tp">${types.map((x,i)=>`<button class="chip" aria-pressed="${i===0}" data-t="${i}">${x[1]}</button>`).join('')}</div>
  <input id="et" class="input" style="margin-top:14px" placeholder="Título. Ex.: Espirros pela manhã" autofocus>
  <textarea id="ed" class="input" rows="3" style="height:auto;padding:12px 16px;margin-top:8px;resize:none" placeholder="Observações, clima, alimento, rotina…"></textarea>
  <button class="btn btn--block" style="margin-top:14px" id="es">Salvar no diário</button><p class="lockline" style="margin-top:12px;justify-content:center;width:100%">${icon('lock')}Privado por padrão</p>`,el=>{
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t){t=types[+b.dataset.t];$$('[data-t]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));}
   if(b.id==='es'){const title=$('#et',el).value.trim();if(!title){$('#et',el).focus();return;}const d=new Date();(S.diaryExtra[diaryPet]=S.diaryExtra[diaryPet]||[]).unshift({t:t[0],c:t[2],date:`${d.getDate()} ${['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'][d.getMonth()]} ${d.getFullYear()}`,title,text:$('#ed',el).value.trim()||t[1]});save();closeSheet();setTimeout(rerender,220);toast('Registrado no diário');}});});}
function activitySheet(){const items=[[USERS.marina,'curtiu a foto do Bento','2 min','#pet/bento'],[USERS.gustavo,'começou a seguir você','14 min','#u/gustavo'],[USERS.clara,'começou a seguir a Luna','1 h','#u/clara'],[USERS.caio,'comentou: "Vou tentar com o Bento"','3 h','#u/caio'],[USERS.renata,'convidou você para a Feira de Adoção','4 h','#explore'],[USERS.helena,'publicou um conteúdo educativo','5 h','#u/helena'],[USERS.tiago,'criou um alerta de pet perdido perto de você','5 h','#lost']];
 sheet(`<h2 class="t-h2">Atividade</h2><div style="margin-top:8px">${items.map(([u,t,a,h])=>`<a class="row" href="${h}" style="padding:10px 4px;border-radius:14px">${av(u.photo,'',u.name)}<div class="grow"><span style="color:var(--ink);font-size:15px;white-space:normal"><b style="display:inline">${esc(u.name)}</b> ${esc(t)}</span><span>há ${a}</span></div></a>`).join('')}</div>
  <p class="muted t-sm" style="margin-top:8px">Notificações nunca citam pets ocultos ou espécies que você bloqueou.</p>`);}
function moreSheet(id){sheet(`<button class="choice" data-act="toast" data-msg="Link copiado">${icon('link')}<div><b>Copiar link</b></div></button>
  <button class="choice" data-act="toast" data-msg="Você verá menos posts assim">${icon('eye-off')}<div><b>Não tenho interesse</b><span>Ajusta suas recomendações</span></div></button>
  <button class="choice" data-act="report" data-id="${id}">${icon('flag')}<div><b style="color:var(--danger)">Denunciar</b><span>Venda de animais, maus-tratos, golpe, assédio</span></div></button>`);}
function reportSheet(){const rs=['Venda ou anúncio de animal','Maus-tratos','Golpe ou fraude','Assédio','Informação de saúde perigosa','Outro'];
 sheet(`<h2 class="t-h2">Denunciar</h2><p class="muted t-sm" style="margin-top:4px">Sua denúncia é anônima para quem publicou.</p><div style="margin-top:14px">${rs.map(r=>`<button class="choice" data-act="toast" data-msg="Denúncia enviada para moderação" data-close-after>${icon('chevron-right')}<div><b>${r}</b></div></button>`).join('')}</div>`);}
function petSheet(){sheet(`<h2 class="t-h2">Adicionar pet</h2><p class="muted t-sm" style="margin-top:4px">Não achou a espécie ou raça? Digite como quiser. Nada bloqueia o cadastro.</p>
  <input class="input" style="margin-top:14px" placeholder="Nome" autofocus><input class="input" style="margin-top:8px" placeholder="Espécie (ex.: cão, jiboia, calopsita…)" list="sp"><datalist id="sp">${['Cão','Gato','Coelho','Hamster','Porquinho-da-índia','Calopsita','Jiboia','Gecko-leopardo','Tarântula','Betta'].map(s=>`<option value="${s}">`).join('')}</datalist>
  <input class="input" style="margin-top:8px" placeholder="Raça (opcional) · SRD, mestiço, não sei">
  <div class="seg seg--block" style="--n:3;--i:0;margin-top:14px"><button aria-selected="true">Público</button><button>Seguidores</button><button>Somente eu</button></div>
  <button class="btn btn--block" style="margin-top:16px" data-act="toast" data-msg="Pet adicionado (demonstração)" data-close-after>Adicionar</button>`);}
function communitySheet(id){const c=COMMUNITIES.find(x=>x.id===id);if(!c)return;
 const posts=visiblePosts().filter(p=>PETS[p.pet].species===c.sp).slice(0,6);
 const mem=Object.values(USERS).filter(u=>u.pets.some(pid=>PETS[pid]&&PETS[pid].species===c.sp)).slice(0,5);
 sheet(`<div class="sheet-media" style="aspect-ratio:16/9">${ph(c.img,900)}</div><h2 class="t-h2" style="margin-top:16px">${esc(c.name)}</h2>
  <div style="display:flex;align-items:center;gap:10px;margin-top:8px"><span class="stack">${mem.map(u=>`<a href="#u/${u.id}">${av(u.photo,'sm',u.name)}</a>`).join('')}</span><span class="muted t-sm">${c.members} membros</span></div>
  <p class="muted t-sm" style="margin-top:12px">Perguntas, experiências e dicas sobre ${esc(SPECIES[c.sp].label.toLowerCase())}. Moderada. Sem venda de animais e sem diagnóstico.</p>
  <button class="btn btn--block ${S.joined[c.id]?'btn--secondary':''}" style="margin-top:14px" data-act="join" data-id="${c.id}">${S.joined[c.id]?'Participando':'Participar'}</button>
  ${posts.length?`<div class="pgrid" style="margin-top:16px">${posts.map(p=>`<button data-act="comments" data-id="${p.id}">${ph(p.img,300)}</button>`).join('')}</div>`:''}`);}
function eventSheet(id){const e=EVENTS.find(x=>x.id===id);if(!e)return;const g=!!S.going[e.id];
 const ppl=Object.values(USERS).filter(u=>u.id!=='me').slice(e.id.charCodeAt(1)%6,(e.id.charCodeAt(1)%6)+6);
 sheet(`<div class="sheet-media" style="aspect-ratio:16/9">${ph(e.img,900)}</div><h2 class="t-h2" style="margin-top:16px">${esc(e.title)}</h2>
  <div class="list" style="margin-top:14px"><div class="row">${icon('calendar')}<div class="grow"><b>${esc(e.when)}</b></div></div><div class="row">${icon('map-pin')}<div class="grow"><b>${esc(e.where)}</b><span>Ponto exato só para inscritos</span></div></div><div class="row">${icon('ruler')}<div class="grow"><b>Porte: ${esc(e.size)}</b></div></div></div>
  <div style="display:flex;align-items:center;gap:10px;margin-top:14px"><span class="stack">${ppl.map(u=>`<a href="#u/${u.id}">${av(u.photo,'sm',u.name)}</a>`).join('')}</span><span class="muted t-sm">${e.going+(g?1:0)} vão</span></div>
  <div class="notice" style="margin-top:14px">${icon('syringe')}<span>Vacinas em dia, guia curta e supervisão. Pets com medo ou no cio devem ficar em casa. Compatibilidade nunca é garantida.</span></div>
  <button class="btn btn--block ${g?'btn--secondary':''}" style="margin-top:14px" data-act="going" data-id="${e.id}">${g?'Vou':'Participar'}</button>`);}
function placeSheet(place){const posts=visiblePosts().filter(p=>p.place===place||p.place.split(',').pop().trim()===place.split(',').pop().trim()).slice(0,9);
 sheet(`<span class="t-eye muted">${icon('map-pin')} Local aproximado</span><h2 class="t-h2" style="margin-top:10px">${esc(place)}</h2><p class="muted t-sm" style="margin-top:4px">${posts.length} publicações por perto. Endereços nunca são mostrados.</p>
  <div class="pgrid" style="margin-top:14px">${posts.map(p=>`<button data-act="comments" data-id="${p.id}">${ph(p.img,300)}</button>`).join('')}</div>`);}
function accessLogSheet(){sheet(`<h2 class="t-h2">Acessos a dados sensíveis</h2><div class="list" style="margin-top:14px">
 ${[...S.shares].reverse().map(s=>`<div class="row"><span class="ico" style="background:#FF9F0A">${icon('key-round')}</span><div class="grow"><b>${esc(s.to)}</b><span>${esc(PETS[s.pet].name)} · ${esc(s.scope.join(', '))} · ${s.exp>Date.now()?'ativo':'expirado'}</span></div></div>`).join('')||'<p class="row muted">Nenhum acesso concedido ainda.</p>'}</div>`);}

/* ---------- Ações ---------- */
document.addEventListener('click',e=>{
 if(e.target.closest('[data-close]')){closeSheet();return;}
 const chip=e.target.closest('[data-sp]');if(chip){$$('[data-sp]').forEach(c=>c.setAttribute('aria-pressed',c===chip));renderResults($('#q')?.value||'',chip.dataset.sp);return;}
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
 if(b.tagName==='A'&&b.getAttribute('href')==='#')e.preventDefault();
 const H=Object.assign({
  back:()=>history.length>1?history.back():(location.hash='#home'),
  search:()=>{if(parse().page!=='explore')location.hash='#explore';setTimeout(()=>$('#q')?.focus(),400);},
  activity:activitySheet, compose:composeSheet, story:()=>storyView(id), lost:()=>{location.hash='#lost';}, more:()=>moreSheet(id), report:reportSheet,
  comments:()=>postSheet(id), product:()=>productSheet(id), 'add-entry':entrySheet, 'share-access':shareSheet, 'add-pet':petSheet, 'access-log':accessLogSheet,
  like:()=>setReaction(id,myReact(allPosts().find(x=>x.id===id))?null:'paw'),
  save:()=>{S.saved[id]=!S.saved[id];save();b.classList.toggle('saved',!!S.saved[id]);toast(S.saved[id]?'Salvo na coleção':'Removido dos salvos','bookmark');},
  share:()=>{if(typeof CHAT!=='undefined')CHAT.shareSheet(id);else toast('Link copiado','link');},
  dbl:()=>{const now=Date.now();if(now-(b._t||0)<320){const p=allPosts().find(x=>x.id===id);if(!myReact(p))setReaction(id,'paw');
   const s=document.createElement('span');s.className='burst';s.innerHTML=icon('paw-print');b.appendChild(s);lucide.createIcons();setTimeout(()=>s.remove(),900);}b._t=now;},
  follow:()=>{S.following[id]=!S.following[id];if(!S.following[id])delete S.following[id];save();rerender();toast(S.following[id]?`Seguindo ${PETS[id].name}`:'Deixou de seguir','paw-print');},
  'follow-user':()=>{const k='u:'+id;S.following[k]=!S.following[k];if(!S.following[k])delete S.following[k];save();const on=!!S.following[k];$$(`[data-act=follow-user][data-id="${id}"]`).forEach(x=>{x.textContent=on?'Seguindo':'Seguir';if(x.classList.contains('btn'))x.classList.toggle('btn--secondary',on);});toast(on?`Seguindo ${user(id).name}`:'Deixou de seguir','user-check');},
  message:()=>toast('Mensagens chegam na fase 2','mail'),
  join:()=>{S.joined[id]=!S.joined[id];save();const on=!!S.joined[id];$$(`[data-act=join][data-id="${id}"]`).forEach(x=>{x.textContent=on?'Participando':'Participar';x.classList.toggle('btn--secondary',on);});if(on)toast('Você entrou na comunidade','users');},
  going:()=>{S.going[id]=!S.going[id];save();const on=!!S.going[id];$$(`[data-act=going][data-id="${id}"]`).forEach(x=>{x.textContent=on?'Vou':'Participar';x.classList.toggle('btn--secondary',on);});if(on)toast('Lembrete criado para o encontro','calendar-check');},
  unblock:()=>{location.hash='#settings';},
  'other-species':()=>toast('Use “Adicionar pet” para qualquer espécie','info'),
  'diary-pet':()=>{diaryPet=id;rerender();},
  remind:()=>toast('Lembrete ativado','bell-ring'),
  'export-card':()=>toast('Resumo pronto para enviar ao veterinário','file-check'),
  revoke:()=>{S.shares=S.shares.filter(s=>s.id!==id);save();rerender();toast('Acesso revogado','shield-check');},
  ptab:()=>{profileTab=+id;rerender();},
  'preview-visitor':()=>{const vis=Object.values(PETS).filter(p=>isMine(p)&&petVis(p)==='public'&&!p.memorial);sheet(`<span class="t-eye muted">Como visitantes veem</span><div style="display:flex;gap:14px;align-items:center;margin-top:14px">${av(USERS.me.photo,'lg')}<div><b class="t-h3">${esc(USERS.me.name)}</b><div class="muted t-sm">@${esc(USERS.me.handle)}</div></div></div>
    ${S.profilePublic?`<p style="margin-top:12px">${esc(USERS.me.bio)}</p>${S.showPetCount?`<p class="muted t-sm" style="margin-top:8px">${vis.length} pets</p>`:''}<div class="list" style="margin-top:14px">${vis.map(p=>`<div class="row">${av(p.photo)}<div class="grow"><b>${esc(p.name)}</b><span>${esc(p.breed)}</span></div></div>`).join('')}</div>`:`<div class="notice" style="margin-top:14px">${icon('lock')}<span>Perfil privado. Visitantes veem só nome e foto.</span></div>`}
    <p class="muted t-sm" style="margin-top:12px">Pets em "Seguidores" ou "Somente eu" e o diário não aparecem aqui.</p>`);},
  toggle:()=>{S[id]=!S[id];save();b.setAttribute('aria-checked',S[id]);},
  'cycle-vis':()=>{const order=['public','followers','private'];const p=PETS[id];S.petVis[id]=order[(order.indexOf(petVis(p))+1)%3];save();rerender();toast(`${p.name}: ${VIS[S.petVis[id]][0]}`,VIS[S.petVis[id]][1]);},
  block:()=>{S.blocked=blocked(id)?S.blocked.filter(x=>x!==id):[...S.blocked,id];save();b.classList.toggle('off',blocked(id));toast(blocked(id)?`${SPECIES[id].label} ocultos em todo o app`:`${SPECIES[id].label} visíveis de novo`,blocked(id)?'eye-off':'eye');},
  theme:()=>{S.theme=id;save();const run=()=>rerender();document.startViewTransition?document.startViewTransition(run):run();},
  export:()=>{const blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'});const u=URL.createObjectURL(blob);const l=document.createElement('a');l.href=u;l.download='petbook-meus-dados.json';l.click();setTimeout(()=>URL.revokeObjectURL(u),1000);toast('Exportação gerada','download');},
  reset:()=>{if(!confirm('Apagar os dados desta demonstração neste aparelho?'))return;localStorage.removeItem(KEY);S=load();rerender();toast('Dados apagados','trash-2');},
  memorialize:()=>sheet(`<h2 class="t-h2">Transformar em memorial</h2><p class="muted" style="margin-top:8px">Fotos, histórias e diário continuam guardados. Nada é anunciado automaticamente e nenhum seguidor recebe notificação.</p>
    <input class="input" style="margin-top:16px" placeholder="Data (opcional)"><input class="input" style="margin-top:8px" placeholder="Uma frase de lembrança (opcional)">
    <p class="muted t-sm" style="margin-top:10px">A causa não é pedida. Você escolhe quem vê.</p><button class="btn btn--block" style="margin-top:16px" data-act="toast" data-msg="Memorial criado (demonstração)" data-close-after>Criar memorial</button>`),
  sighting:()=>{const k=S.sightings.length,a=(k*2.4+0.7),r=0.004+0.002*(k%3);S.sightings.push({lat:LOST.center[0]+Math.sin(a)*r,lng:LOST.center[1]+Math.cos(a)*r,t:Date.now()});save();if(parse().page!=='lost')location.hash='#lost';else rerender();toast('Avistamento enviado com sua região aproximada','map-pin');},
  tags:()=>{e.stopPropagation();const m=b.closest('.media');m.classList.toggle('show-tags');$$('.tag',m).forEach(t=>t.tabIndex=m.classList.contains('show-tags')?0:-1);},
  place:()=>placeSheet(id), community:()=>communitySheet(id), event:()=>eventSheet(id),
  fly:()=>{if(!map)return;const [la,ln]=id.split(',').map(Number);map.flyTo([la,ln],16,{duration:.9});scrollTo({top:0,behavior:'smooth'});},
  'theme-toggle':()=>{const cur=document.documentElement.dataset.theme;S.theme=cur==='dark'?'light':'dark';save();const run=()=>rerender();document.startViewTransition?document.startViewTransition(run):run();},
  found:()=>{closeSheet();setTimeout(foundSheet,240);},
  capture:()=>{closeSheet();toast('Foto enviada para verificação. O tutor foi avisado.','shield-check');},
  buy:()=>toast('Abriria a loja em nova aba (demonstração)','external-link'),
  'vet-topic':()=>{V.vet.t=id;rerender();},
  'vet-reply':()=>sheet(`<h2 class="t-h2">Orientação pública</h2><p class="muted t-sm" style="margin-top:6px">Seja educativa(o). Sem diagnóstico ou prescrição por aqui; sugira avaliação presencial quando necessário.</p><textarea class="input" rows="4" style="height:auto;padding:12px 16px;margin-top:14px;resize:none" autofocus placeholder="Escreva sua orientação…"></textarea><button class="btn btn--block" style="margin-top:12px" data-act="toast" data-msg="Orientação publicada" data-close-after>Publicar</button>`),
  toast:()=>{toast(b.dataset.msg||'Feito');if('closeAfter' in b.dataset)closeSheet();}
 },typeof ACT==='undefined'?{}:ACT);
 const fn=H[a];if(fn)fn(e,b,id);
});
document.addEventListener('input',e=>{if(e.target.id==='q'){const on=$('[data-sp][aria-pressed=true]');renderResults(e.target.value,on?on.dataset.sp:'all');}});

/* Boot */
/* O boot acontece em features.js, depois que todos os módulos carregam. */
