'use strict';
/* PetBook — módulos extras: reações, republicar, chat, veterinários, cadastro inicial, perfis,
   ajustes completos, convites para testadores, risadas em vídeo e comentários orgânicos.
   Carregado depois de app.js; registra telas em V e ações em ACT. */
const ACT={};
/* Transições entre telas: pula quando a aba está escondida e nunca deixa promessa rejeitada solta. */
(function(){const svt=document.startViewTransition?.bind(document);if(!svt)return;const ok=Promise.resolve();
 document.startViewTransition=cb=>{if(document.hidden){cb();return {finished:ok,ready:ok,updateCallbackDone:ok,skipTransition(){}};}
  const t=svt(cb);[t.ready,t.finished,t.updateCallbackDone].forEach(p=>p&&p.catch(()=>{}));return t;};})();

/* ---------- Comentários orgânicos ---------- */
const C_POOL=['Que fofura 😍','Esse olhar me pegou','Kkkkkk não aguento','Que foto linda!','Manda um beijo pra ele(a)','Quantos anos?','Qual a raça?','Meu pet faz igualzinho','Socorro que coisa mais linda','Amei a foto','Que pelagem bonita','Isso é muito ele(a) 😂','Parece um bichinho de pelúcia','Dia feliz!','Que paz','Saudade do meu','Quero apertar','Obra de arte','Que lugar é esse?','Tô rindo até agora','Ele(a) sabe que é lindo(a)','Que elegância','Que energia boa','Melhor perfil daqui','Esse merece um petisco','Que olhar de quem aprontou','Lindeza demais','Dá vontade de levar pra casa','Que expressão kkkk','Perfeito(a)'];
const C_FUNNY=['KKKKKKKK morri','Não consigo parar de rir 😂','Minha filha riu alto aqui','O mais dramático do bairro','A cara de culpa kkk','Isso merece um prêmio','Tô chorando de rir','Quem nunca 😂','Gênio do crime','Assisti 10 vezes'];
const C_Q=['Qual ração vocês usam?','Ele(a) se dá bem com gatos?','Onde fica esse parque?','Como foi a adaptação?','Toma banho com que frequência?'];
const FUNNY_IDS=['q6','q7','q21','p8','p12','p9','q14','q23','p11','q2','q16'];
(function organicComments(){const users=Object.keys(USERS).filter(u=>u!=='me');
 POSTS.forEach(p=>{const h=hash(p.id),owner=PETS[p.pet]?.owner;if(FUNNY_IDS.includes(p.id))p.funny=true;
  if(h%11===0){p.comments=p.comments.slice(0,1);return;}
  const n=Math.max(0,Math.round(Math.min(22,p.likes/260)*(((h>>3)%9)/8+.25)));
  const extra=[];for(let k=0;k<n;k++){const u=users[(h+k*13)%users.length];if(u===owner)continue;
   const pool=p.funny&&k%2===0?C_FUNNY:k%7===3?C_Q:C_POOL;extra.push([u,pool[(h+k*7)%pool.length]]);
   if(k%6===4&&owner&&USERS[owner])extra.push([owner,['Obrigado(a)! 🐾','Kkk ele(a) agradece','Sim! Mandamos beijo','Valeu pelo carinho'][k%4]]);}
  p.comments=[...p.comments,...extra];});})();

/* ---------- Reações ---------- */
let pickerFor=null;
function closePicker(){const p=$('.picker');if(p){p.classList.add('out');setTimeout(()=>p.remove(),180);}pickerFor=null;}
function openPicker(btn,id){closePicker();pickerFor=id;const r=btn.getBoundingClientRect();
 const el=document.createElement('div');el.className='picker';el.setAttribute('role','menu');el.setAttribute('aria-label','Escolha uma reação');
 const cur=myReact(allPosts().find(x=>x.id===id)||{id});
 el.innerHTML=Object.entries(REACT).map(([k,v],i)=>`<button role="menuitem" data-r="${k}" style="--d:${i*35}ms" class="${cur===k?'on':''}" aria-label="${v.label}" title="${v.label}">${k==='paw'?icon('paw-print'):`<span>${v.e}</span>`}</button>`).join('');
 document.body.appendChild(el);lucide.createIcons();
 const w=el.offsetWidth,x=Math.min(innerWidth-w-10,Math.max(10,r.left-8)),y=r.top-el.offsetHeight-10;
 el.style.left=x+'px';el.style.top=(y<10?r.bottom+10:y)+'px';
 el.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;e.stopPropagation();const k=b.dataset.r;setReaction(id,cur===k?null:k);closePicker();});
 el.querySelector('button')?.focus({preventScroll:true});}
document.addEventListener('pointerdown',e=>{if(pickerFor&&!e.target.closest('.picker,[data-act=react]'))closePicker();},true);
addEventListener('scroll',()=>{if(pickerFor)closePicker();},{passive:true});
function setReaction(id,k){const p=allPosts().find(x=>x.id===id);if(!p)return;delete S.liked[id];if(k)S.reactions[id]=k;else delete S.reactions[id];save();
 $$(`[data-act=react][data-id="${id}"]`).forEach(b=>{const big=b.classList.contains('act-lg');b.classList.toggle('on',!!k);
  b.innerHTML=(k&&k!=='paw'?`<span class="r-emo${big?'':' big'}">${REACT[k].e}</span>`:icon('paw-print'))+(big?`<span data-count>${fmt(likeCount(p))}</span>`:'');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');});
 $$(`[data-post="${id}"] [data-count], .sheet [data-count]`).forEach(x=>{if(x.closest('[data-post]')?.dataset.post===id||x.closest('.sheet'))x.textContent=fmt(likeCount(p));});
 $$(`[data-post="${id}"] .r-stack`).forEach(s=>s.innerHTML=topReacts(p).map(reactGlyph).join(''));lucide.createIcons();}
ACT.react=(e,b,id)=>{e.stopPropagation();if(pickerFor===id){closePicker();return;}openPicker(b,id);};
ACT.who=(e,b,id)=>{const p=allPosts().find(x=>x.id===id);if(!p)return;const h=hash(id),us=Object.values(USERS).filter(u=>u.id!=='me'&&!u.bot);const tops=topReacts(p);
 const rows=us.slice(0,14).map((u,k)=>[u,tops[(h+k)%tops.length]]);const mine=myReact(p);if(mine)rows.unshift([USERS.me,mine]);
 sheet(`<h2 class="t-h2">Reações</h2><p class="muted t-sm" style="margin-top:4px">${fmt(likeCount(p))} no total · mostrando algumas</p>
  <div class="chips" style="margin-top:12px">${tops.map(k=>`<span class="chip">${reactGlyph(k)} ${REACT[k].label}</span>`).join('')}</div>
  <div class="list" style="margin-top:14px">${rows.map(([u,k])=>`<a class="row" href="${u.id==='me'?'#profile':'#u/'+u.id}">${av(u.photo,'',u.name)}<div class="grow"><b>${u.id==='me'?'Você':esc(u.name)}</b><span>@${esc(u.handle)}</span></div><span class="trail r-big">${reactGlyph(k)}</span></a>`).join('')}</div>`);};

/* ---------- Republicar ---------- */
ACT.repost=(e,b,id)=>{const p=allPosts().find(x=>x.id===id);if(!p)return;const orig=p.of||p.id,done=!!S.reposts[orig];
 sheet(`<h2 class="t-h2">${done?'Você já republicou':'Republicar'}</h2><p class="muted t-sm" style="margin-top:4px">A publicação aparece no seu perfil e no feed de quem segue você, com crédito para ${esc(PETS[p.pet].name)}.</p>
  ${done?`<button class="choice" style="margin-top:16px" data-act="unrepost" data-id="${orig}">${icon('undo-2')}<div><b>Desfazer republicação</b></div></button>`:
  `<button class="choice" style="margin-top:16px" data-act="do-repost" data-id="${orig}">${icon('repeat-2')}<div><b>Republicar agora</b><span>Sem comentário</span></div></button>
   <textarea id="rpn" class="input" rows="2" placeholder="Ou escreva algo antes de republicar…" style="height:auto;padding:12px 16px;margin-top:12px;resize:none" maxlength="140"></textarea>
   <button class="btn btn--block" style="margin-top:10px" data-act="do-repost" data-id="${orig}" data-note="1">Republicar com comentário</button>`}`);};
ACT['do-repost']=(e,b,id)=>{const o=allPosts().find(x=>x.id===id);if(!o)return;const note=b.dataset.note?($('#rpn')?.value.trim()||''):'';
 S.reposts[id]={at:Date.now(),note};S.myPosts.unshift({...o,id:'rp_'+id+'_'+Date.now(),of:id,repostBy:'me',repostNote:note,ago:0,simLikes:0,simComments:[]});save();closeSheet();toast('Republicado no seu perfil','repeat-2');setTimeout(rerender,240);};
ACT.unrepost=(e,b,id)=>{delete S.reposts[id];S.myPosts=S.myPosts.filter(p=>p.of!==id);save();closeSheet();toast('Republicação desfeita','undo-2');setTimeout(rerender,240);};

/* ---------- Vídeos ---------- */
ACT.sound=(e,b)=>{e.stopPropagation();const v=b.closest('.media').querySelector('video');if(!v)return;
 $$('video').forEach(o=>{if(o!==v){o.muted=true;o.closest('.media')?.querySelector('.vid-snd')&&(o.closest('.media').querySelector('.vid-snd').innerHTML=icon('volume-x'));}});
 v.muted=!v.muted;if(!v.muted)v.play().catch(()=>{});b.innerHTML=icon(v.muted?'volume-x':'volume-2');b.setAttribute('aria-label',v.muted?'Ativar som':'Desativar som');lucide.createIcons();};
let vidIO;
function watchVideos(){vidIO=vidIO||new IntersectionObserver(es=>es.forEach(en=>{const v=en.target;if(en.isIntersecting&&en.intersectionRatio>.55){v.play().catch(()=>{});}else{v.pause();}}),{threshold:[0,.55,1]});
 $$('video:not([data-w])').forEach(v=>{v.dataset.w=1;vidIO.observe(v);v.addEventListener('loadeddata',()=>v.closest('.ph')?.classList.add('loaded'),{once:true});});}
V.videos=()=>{const vids=visiblePosts().filter(p=>p.video),funny=visiblePosts().filter(p=>p.funny&&!p.video);
 return setI([`<div class="hero-h"><span class="t-eye muted">Para rir junto</span><h1 class="t-display">Risadas</h1></div>`,
  `<p class="muted" style="max-width:52ch">Vídeos e fotos engraçadas da comunidade. Toque no ícone de som para ouvir.</p>`,
  ...vids.map(postCard),
  funny.length?`<div class="section"><div class="section-h"><h2 class="t-h2">Fotos que fazem rir</h2></div><div class="pgrid">${funny.map(p=>`<button data-act="comments" data-id="${p.id}">${ph(p.img,400)}</button>`).join('')}</div></div>`:'',
  typeof NATURE!=='undefined'?natureHTML():''].filter(Boolean));};
/* Silvestres: para admirar. Nunca aparecem como pet nem em compra/adoção. */
function natureHTML(){const list=NATURE.filter(n=>!blocked(n.sp));if(!list.length)return '';
 return `<div class="section"><div class="section-h"><h2 class="t-h2">Natureza</h2><span class="muted t-sm">silvestres</span></div>
  <div class="notice" style="margin-bottom:14px">${icon('trees')}<span><b style="color:var(--ink)">Admire de longe.</b> Macacos, corujas e serpentes selvagens não são pets: no Brasil, ter animal silvestre sem autorização é proibido e faz mal a eles.</span></div>
  <div class="nature">${list.map((n,i)=>`<button class="nat" data-act="nature" data-id="${i}">${ph(n.img,600,'',n.title)}<span><b>${esc(n.cap)}</b><small>${esc(n.title)}</small></span></button>`).join('')}</div></div>`;}
ACT.nature=(e,b,id)=>{const n=NATURE.filter(x=>!blocked(x.sp))[+id];if(!n)return;
 sheet(`<div class="sheet-media">${ph(n.img,1000,'',n.title)}</div><h2 class="t-h2" style="margin-top:14px">${esc(n.cap)}</h2><p class="muted" style="margin-top:4px">${esc(n.title)} · animal silvestre</p>
  <div class="notice" style="margin-top:12px">${icon('shield-check')}<span>Silvestres vivem melhor na natureza. Viu um ferido ou fora do lugar? Acione o órgão ambiental ou a polícia ambiental da sua região, sem tentar pegar.</span></div>
  <div class="two" style="margin-top:12px"><button class="btn btn--secondary" data-act="nat-react" data-msg="😂">😂 Rindo</button><button class="btn btn--secondary" data-act="nat-react" data-msg="😍">😍 Amei</button></div>`);};
ACT['nat-react']=(e,b)=>{b.classList.add('bump');toast(`Você reagiu ${b.dataset.msg}`,'heart');};

/* ---------- Abrir post por rota (#post/id), usado pelas notificações ---------- */
V.post=r=>{setTimeout(()=>postSheet(r.id),60);return V.home(r);};
V.saved=()=>{const ps=allPosts().filter(p=>S.saved[p.id]);return setI([`<div class="hero-h"><h1 class="t-display">Salvos</h1></div>`,
 ps.length?`<div class="pgrid">${ps.map(p=>`<button data-act="comments" data-id="${p.id}">${ph(p.img,400)}</button>`).join('')}</div>`:empty('bookmark','Nada salvo ainda','Toque no marcador de um post para guardar aqui.')]);};
function empty(ic,t,s,cta=''){return `<div class="empty">${icon(ic)}<p class="t-h3">${esc(t)}</p><p class="muted t-sm">${esc(s)}</p>${cta}</div>`;}

/* ---------- Notificações ---------- */
const SEED_NOTIFS=[{u:'marina',t:'reagiu 😍 à foto do Bento',h:'#pet/bento',m:2},{u:'gustavo',t:'começou a seguir você',h:'#u/gustavo',m:14},{u:'clara',t:'começou a seguir a Luna',h:'#u/clara',m:60},
 {u:'caio',t:'comentou: "Vou tentar com o Bento"',h:'#u/caio',m:180},{u:'renata',t:'convidou você para a Feira de Adoção',h:'#explore',m:240},{u:'tiago',t:'criou um alerta de pet perdido perto de você',h:'#lost',m:300},{u:'helena',t:'publicou um conteúdo educativo',h:'#u/helena',m:320}];
function activitySheet(){const now=Date.now();const live=S.notifs.map(n=>({...n,m:Math.max(0,Math.round((now-n.at)/60000))}));
 const items=[...live,...(ACC.current&&ACC.current!=='demo'?[]:SEED_NOTIFS)];S.notifSeen=now;save();updateBell();
 sheet(`<div class="sheet-h"><h2 class="t-h2">Notificações</h2><button class="link t-sm" data-act="test-notif">Testar</button></div>
  <div style="margin-top:8px">${items.map(n=>{const u=n.u?user(n.u):null;return `<a class="row notif-row" href="${n.h||'#home'}">${u?av(u.photo,'',u.name):`<span class="ico" style="background:var(--accent)">${icon('bell')}</span>`}<div class="grow"><span class="nt">${u?`<b>${esc(u.name)}</b> `:''}${esc(n.t)}</span><span>${n.m<1?'agora':'há '+ago(n.m)}</span></div></a>`;}).join('')||empty('bell','Tudo em dia','Quando alguém reagir ou comentar, aparece aqui.')}</div>
  <p class="muted t-sm" style="margin-top:8px">Notificações nunca citam pets ocultos ou espécies que você bloqueou.</p>`);}
ACT.activity=()=>activitySheet();
ACT['test-notif']=()=>{closeSheet();const u=Object.values(USERS).filter(x=>x.id!=='me'&&x.pets.length)[Math.floor(Math.random()*12)];setTimeout(()=>notify({user:u.id,text:'reagiu 😂 a uma foto sua',href:'#profile'}),300);};

/* ---------- Chat ---------- */
const CHAT_SEED={
 marina:[['them','Oi! Vi que o Bento gosta do Ibirapuera. O Thor vai estar em SP no sábado 🐾',300],['me','Que legal! A gente costuma ir de manhã cedo',290],['them','Combinado então. O Thor é tranquilo com outros cães',280]],
 helena:[['them','Olá! Vi sua pergunta sobre espirros no frio. Anote no diário quando acontece e leve na próxima consulta, tá? Por aqui só consigo orientar de forma geral.',1500]],
 tiago:[['them','Oi, você mora perto do Butantã? A Paçoquinha sumiu ontem 😢',320],['them','Se vir uma cachorrinha caramelo com coleira azul, me avisa por aqui',318]],
 gustavo:[['them','Oi! Tô pensando em adotar mas moro em apartamento pequeno. Beagle é muito agitado?',800],['me','Bastante energia! Precisa de passeio todo dia. Já pensou em um SRD adulto?',780],['them','Boa ideia, vou na feira de adoção sábado',770]],
 clara:[['them','A Luna é resgatada também, né? Que história linda',2600]],
 caio:[['them','Dica pro Bento: recompensa quando ele estiver calmo na porta, antes de sair pro passeio',4000]]};
const CHAT_REPLY={_:['Que bom! 😊','Kkkk verdade','Combinado!','Manda foto depois!','Ele(a) é demais','Obrigado(a)! 🐾','Vou ver e te aviso','Haha amei'],
 helena:['Boa observação! Anote no diário e mostre na consulta presencial.','Por aqui consigo orientar só de forma geral, tá? Se piorar, procure atendimento.'],
 eduardo:['Para exóticos, temperatura e luz fazem muita diferença. Vale uma consulta presencial.','Ótima pergunta! Em geral, mudanças de apetite merecem avaliação.'],
 tiago:['Muito obrigado! Qualquer pista ajuda 🙏','Se vir, me manda a localização aproximada pelo app'],
 gustavo:['Valeu pela dica!','Vou pesquisar mais antes de decidir']};
const CHAT={
 thread(id){const demo=!ACC.current||ACC.current==='demo';const seed=(demo?CHAT_SEED[id]||[]:[]).map(([f,t,m],k)=>({f,t,at:Date.now()-m*60000,k:'s'+k}));return [...seed,...(S.chats[id]||[])];},
 ids(){const set=new Set([...Object.keys(CHAT_SEED),...Object.keys(S.chats)]);if(ACC.current&&ACC.current!=='demo')Object.keys(CHAT_SEED).forEach(k=>{if(!S.chats[k])set.delete(k);});return [...set].filter(id=>USERS[id]&&id!=='me');},
 last(id){const t=this.thread(id);return t[t.length-1];},
 unread(){return this.ids().filter(id=>{const l=this.last(id);return l&&l.f==='them'&&(S.chatRead[id]||0)<l.at;}).length;},
 send(id,t,extra){(S.chats[id]=S.chats[id]||[]).push({f:'me',t,at:Date.now(),...(extra||{})});save();this.replyLater(id);},
 replyLater(id){const pool=CHAT_REPLY[id]||CHAT_REPLY._;const delay=1400+Math.random()*2200;
  setTimeout(()=>{const open=parse().page==='chat'&&parse().id===id;if(open)$('#typing')?.removeAttribute('hidden');
   setTimeout(()=>{const t=pool[Math.floor(Math.random()*pool.length)];(S.chats[id]=S.chats[id]||[]).push({f:'them',t,at:Date.now()});save();
    if(parse().page==='chat'&&parse().id===id){S.chatRead[id]=Date.now();save();renderThread(id);}else notify({user:id,text:`enviou: ${t}`,href:`#chat/${id}`});updateBell();},1200+Math.random()*900);},delay);},
 shareSheet(postId){const p=allPosts().find(x=>x.id===postId);const us=[...this.ids(),...Object.keys(USERS).filter(u=>u!=='me'&&!USERS[u].bot&&!this.ids().includes(u))].filter(u=>!USERS[u].bot).slice(0,14).map(id=>USERS[id]);
  sheet(`<h2 class="t-h2">Enviar</h2><label class="search" style="margin-top:12px">${icon('search')}<input class="input" id="shq" placeholder="Buscar pessoa" autocomplete="off"></label>
   <div class="share-grid" id="shg">${us.map(u=>`<button class="share-p" data-u="${u.id}">${av(u.photo,'lg',u.name)}<span>${esc(u.name.split(' ')[0])}</span></button>`).join('')}</div>
   <div class="two" style="margin-top:12px"><button class="btn btn--secondary" data-act="copy-link" data-id="${postId}">${icon('link')}Copiar link</button><button class="btn btn--secondary" data-act="native-share" data-id="${postId}">${icon('share')}Mais opções</button></div>`,el=>{
   $('#shq',el).addEventListener('input',e=>{const q=e.target.value.toLowerCase();$$('.share-p',el).forEach(b=>b.hidden=!user(b.dataset.u).name.toLowerCase().includes(q));});
   el.addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b||b.classList.contains('sent'))return;CHAT.send(b.dataset.u,'',{post:postId});b.classList.add('sent');b.querySelector('span').textContent='Enviado';toast(`Enviado para ${user(b.dataset.u).name.split(' ')[0]}`,'send');});});}
};
ACT['copy-link']=(e,b,id)=>{copyText(`${BRAND.url}#post/${id}`);toast('Link copiado','link');};
ACT['native-share']=(e,b,id)=>{const url=`${BRAND.url}#post/${id}`;if(navigator.share)navigator.share({title:BRAND.name,url}).catch(()=>{});else{copyText(url);toast('Link copiado','link');}};
function copyText(t){if(navigator.clipboard)navigator.clipboard.writeText(t).catch(()=>fallbackCopy(t));else fallbackCopy(t);}
function fallbackCopy(t){const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();}
const hm=at=>{const d=new Date(at),n=new Date();return d.toDateString()===n.toDateString()?d.toTimeString().slice(0,5):d.toLocaleDateString('pt-BR',{day:'2-digit',month:'short'}).replace('.','');};
V.chat=r=>{if(r.id&&USERS[r.id])return threadView(r.id);
 const ids=CHAT.ids().sort((a,b)=>(CHAT.last(b)?.at||0)-(CHAT.last(a)?.at||0));
 return setI([`<div class="hero-h"><span class="t-eye muted">Conversas privadas</span><h1 class="t-display">Mensagens</h1></div>`,
  `<div class="chat-tools"><label class="search" style="flex:1">${icon('search')}<input class="input" id="cq" placeholder="Buscar conversa" autocomplete="off"></label><button class="btn btn--sm" data-act="new-chat">${icon('square-pen')}Nova</button></div>`,
  `<div class="list chat-list" id="clist2">${ids.map(id=>{const u=USERS[id],l=CHAT.last(id),un=l&&l.f==='them'&&(S.chatRead[id]||0)<l.at;
   return `<a class="row chat-row${un?' unread':''}" href="#chat/${id}" data-name="${esc(u.name.toLowerCase())}">${av(u.photo,'lg',u.name)}<div class="grow"><b>${esc(u.name)}${u.vet?` ${icon('badge-check','vbadge')}`:''}</b><span>${l?(l.f==='me'?'Você: ':'')+esc(l.post?'enviou uma publicação':l.img?'enviou uma foto':l.t):'Comece a conversa'}</span></div><span class="trail chat-meta">${l?hm(l.at):''}${un?'<i class="udot"></i>':''}</span></a>`;}).join('')||`<div class="row muted">Nenhuma conversa ainda.</div>`}</div>`,
  `<p class="muted t-sm" style="margin-top:12px">${icon('lock')} Mensagens privadas. Quem pode falar com você: ${({all:'todos',followers:'pessoas que você segue',none:'ninguém'})[S.dmFrom]}. Ajuste em Ajustes › Mensagens.</p>`]);};
function bubble(m){if(m.post){const p=allPosts().find(x=>x.id===m.post);if(!p)return '';const pet=PETS[p.pet];
  return `<button class="msg-post" data-act="comments" data-id="${p.id}">${ph(p.img,400)}<span>${av(pet.photo,'xs')}<b>${esc(pet.name)}</b></span><small>${esc(p.caption.slice(0,60))}</small></button>`;}
 if(m.img)return `<span class="msg-img">${ph(m.img,600)}</span>`;return esc(m.t);}
function threadView(id){const u=USERS[id];S.chatRead[id]=Date.now();save();
 return `<div class="thread"><div class="thread-h"><a href="#u/${id}" class="thread-who">${av(u.photo,'',u.name)}<div><b>${esc(u.name)}</b><span class="muted t-sm">${u.vet?'Veterinário(a) verificado(a) · orientação geral':'@'+esc(u.handle)}</span></div></a></div>
  ${u.vet?`<div class="notice" style="margin:8px 0 0">${icon('stethoscope')}<span>Orientação geral e educativa. Diagnóstico e prescrição só em consulta.</span></div>`:''}
  <div class="msgs" id="msgs">${msgsHTML(id)}</div>
  <form class="composer" id="composer"><label class="icon-btn" aria-label="Enviar foto"><input type="file" accept="image/*" id="cimg" hidden>${icon('image')}</label><input class="input" id="cmsg" placeholder="Mensagem" autocomplete="off" maxlength="500" aria-label="Mensagem"><button class="send" aria-label="Enviar">${icon('arrow-up')}</button></form></div>`;}
function msgsHTML(id){let lastDay='';return CHAT.thread(id).map(m=>{const day=new Date(m.at).toDateString();const sep=day!==lastDay?`<div class="day">${new Date(m.at).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'short'})}</div>`:'';lastDay=day;
  return `${sep}<div class="msg ${m.f==='me'?'me':'them'}${m.post||m.img?' rich':''}"><div class="b">${bubble(m)}</div><time>${hm(m.at)}</time></div>`;}).join('')+`<div class="msg them typing" id="typing" hidden><div class="b"><i></i><i></i><i></i></div></div>`;}
function renderThread(id){const box=$('#msgs');if(!box)return;box.innerHTML=msgsHTML(id);lucide.createIcons();$$('#msgs .ph img').forEach(img=>{img.onload=()=>img.parentNode.classList.add('loaded');if(img.complete)img.parentNode.classList.add('loaded');});scrollTo({top:document.body.scrollHeight,behavior:'smooth'});}
function bindThread(id){const f=$('#composer');if(!f)return;scrollTo({top:document.body.scrollHeight});
 f.addEventListener('submit',e=>{e.preventDefault();const i=$('#cmsg');const t=i.value.trim();if(!t)return;CHAT.send(id,t);i.value='';renderThread(id);});
 $('#cimg').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const d=await readImage(file,900,.8);CHAT.send(id,'',{img:d});renderThread(id);}catch(err){toast('Não deu para abrir esta imagem','image-off');}});}
ACT['new-chat']=()=>{const us=Object.values(USERS).filter(u=>u.id!=='me').sort((a,b)=>a.name.localeCompare(b.name));
 sheet(`<h2 class="t-h2">Nova mensagem</h2><label class="search" style="margin-top:12px">${icon('search')}<input class="input" id="ncq" placeholder="Para quem?" autocomplete="off"></label>
  <div class="list" style="margin-top:12px;max-height:56vh;overflow:auto" id="ncl">${us.map(u=>`<a class="row" href="#chat/${u.id}" data-n="${esc(u.name.toLowerCase())}">${av(u.photo,'',u.name)}<div class="grow"><b>${esc(u.name)}</b><span>@${esc(u.handle)}${u.vet?' · veterinário(a)':''}</span></div></a>`).join('')}</div>`,el=>{
  $('#ncq',el).addEventListener('input',e=>{const q=e.target.value.toLowerCase();$$('#ncl .row',el).forEach(r=>r.hidden=!r.dataset.n.includes(q));});});};
ACT.message=()=>{const r=parse();const id=r.page==='u'?r.id:null;if(id)location.hash='#chat/'+id;};
document.addEventListener('input',e=>{if(e.target.id==='cq'){const q=e.target.value.toLowerCase();$$('#clist2 .chat-row').forEach(r=>r.hidden=!r.dataset.name.includes(q));}});

/* ---------- Veterinários ---------- */
V.vets=()=>{const sp=[...new Set(Object.values(USERS).filter(u=>u.vet).flatMap(u=>u.vet.areas||[u.vet.area]))];const t=V.vets.t||'Todas';
 const list=Object.values(USERS).filter(u=>u.vet&&(t==='Todas'||(u.vet.areas||[u.vet.area]).includes(t)));
 return setI([`<div class="hero-h"><span class="t-eye muted">Profissionais verificados</span><h1 class="t-display">Veterinários</h1></div>`,
  `<p class="muted" style="max-width:56ch">O selo confirma o registro profissional. Não é pago, não é ranking e não garante resultado. Perfis e números de CRMV abaixo são fictícios.</p>`,
  `<div class="rail" style="margin-top:20px;padding-block:2px">${['Todas',...sp].map(x=>`<button class="chip" aria-pressed="${x===t}" data-act="vets-sp" data-id="${esc(x)}">${esc(x)}</button>`).join('')}</div>`,
  `<div class="vet-list">${list.map(u=>`<article class="vet-card"><a href="#u/${u.id}" class="vet-top">${av(u.photo,'lg',u.name)}<div class="grow"><b>${esc(u.name)} ${icon('badge-check','vbadge')}</b><span class="muted t-sm">${esc(u.vet.crmv)}</span><span class="muted t-sm">${esc(u.city)}</span></div></a>
   <div class="chips" style="margin-top:12px">${(u.vet.areas||[u.vet.area]).map(a=>`<span class="chip chip--sm">${esc(a)}</span>`).join('')}</div>
   <p class="t-sm" style="margin-top:10px;color:var(--ink-2)">${esc(u.bio)}</p>
   <p class="muted t-sm" style="margin-top:8px">${icon('clock')} ${esc(u.vet.hours||'Atendimento presencial com agendamento')}</p>
   <div class="two" style="margin-top:12px"><a class="btn btn--sm btn--secondary" href="#u/${u.id}">Ver perfil</a><a class="btn btn--sm" href="#chat/${u.id}">${icon('message-circle')}Mensagem</a></div></article>`).join('')}</div>`,
  `<a class="row card" href="#vet" style="margin-top:24px;padding:14px 16px"><span class="ico" style="background:#248A3D">${icon('stethoscope')}</span><div class="grow"><b>É veterinário(a)?</b><span>Veja o painel de pedidos de ajuda (demonstração)</span></div><span class="trail">${icon('chevron-right')}</span></a>`]);};
ACT['vets-sp']=(e,b,id)=>{V.vets.t=id;rerender();};

/* ---------- Perfis neste aparelho ---------- */
const DEMO_ME=structuredClone(USERS.me),DEMO_PET_IDS=Object.keys(PETS).filter(k=>PETS[k].owner==='me'),DEMO_PETS=Object.fromEntries(DEMO_PET_IDS.map(k=>[k,structuredClone(PETS[k])]));
function applyAccount(){Object.keys(PETS).forEach(k=>{if(PETS[k].owner==='me')delete PETS[k];});
 const demo=!ACC.current||ACC.current==='demo';
 if(demo||!S.profile){Object.assign(USERS.me,structuredClone(DEMO_ME));Object.assign(PETS,structuredClone(DEMO_PETS));}
 else{const pr=S.profile;USERS.me={id:'me',name:pr.name,handle:pr.handle,photo:pr.photo||F.theo,bio:pr.bio||'',city:pr.city||'',cover:pr.cover||P.goldenGrass,pets:S.myPets.map(p=>p.id)};
  S.myPets.forEach(p=>{PETS[p.id]={...p,owner:'me'};if(!DIARY[p.id])DIARY[p.id]={weight:[],weightUnit:p.species==='rodent'?'g':'kg',next:{title:'Configurar lembretes',when:'quando quiser',date:'—'},events:[]};});}
 if(!PETS[diaryPet]||!isMine(PETS[diaryPet]))diaryPet=(Object.values(PETS).find(p=>isMine(p)&&!p.memorial)||{}).id||'';}
function switchAccount(id){ACC.current=id;saveAcc();S=load();applyAccount();applyPrefs();location.hash='#home';rerender();}
V.accounts=()=>`<div class="acc"><span class="t-eye muted">${BRAND.name} · perfis neste aparelho</span><h1 class="t-display" style="margin-top:12px">Quem está usando?</h1>
 <p class="muted" style="margin-top:12px;max-width:46ch">Cada pessoa pode ter o próprio perfil neste aparelho. Nada vai para servidor nesta versão de teste.</p>
 <div class="acc-grid">${ACC.list.map(a=>`<button class="acc-p" data-act="use-acc" data-id="${a.id}">${av(a.photo||F.theo,'xl',a.name)}<b>${esc(a.name)}</b><span class="muted t-sm">${a.demo?'Perfil de demonstração':'Seu perfil'}</span></button>`).join('')}
  <a class="acc-p" href="#welcome"><span class="acc-new">${icon('plus')}</span><b>Criar novo perfil</b><span class="muted t-sm">Nome, foto e seus pets</span></a></div></div>`;
ACT['use-acc']=(e,b,id)=>switchAccount(id);

/* ---------- Boas-vindas (primeiro acesso) ---------- */
const SP_PICK=[['dog','Cão','dog'],['cat','Gato','cat'],['bird','Ave','bird'],['fish','Peixe','fish'],['rabbit','Coelho','rabbit'],['rodent','Roedor','squirrel'],['reptile','Réptil','turtle'],['snake','Serpente','worm'],['amphibian','Anfíbio','droplet'],['spider','Aracnídeo','bug'],['farm','Rural','wheat'],['other','Outro','sparkles']];
const INTERESTS=['Adoção','Saúde e prevenção','Adestramento','Humor','Fotografia','Alimentação','Exóticos','Encontros','Resgate','Viagem com pet','Idosos (pets)','Filhotes'];
const AVATARS=[F.theo,F.marina,F.rafael,F.clara,F.diego,F.yumi,F.bruno,F.ana];
let W=null;
function wInit(){W={step:0,name:'',handle:'',photo:'',city:'',mode:'one',pets:[],block:['spider'],interests:[],pub:true,approx:true,draft:null};}
V.welcome=()=>{if(!W)wInit();const s=W.step,total=6;
 const dots=`<div class="w-dots" aria-hidden="true">${Array.from({length:total},(_,i)=>`<i class="${i<=s?'on':''}"></i>`).join('')}</div>`;
 const nav=(next='Continuar',dis=false)=>`<div class="w-nav">${s>0?`<button class="btn btn--secondary" data-act="w-back">Voltar</button>`:'<span></span>'}<button class="btn btn--accent" data-act="w-next"${dis?' disabled':''}>${next}</button></div>`;
 const panes=[
  ()=>`<div class="w-hero"><div class="w-collage">${[P.beagle,P.catOrange,P.parakeet,P.pig,P.python,P.rabbitW,P.goldenPup,P.frog,P.horseW].map((im,i)=>`<span style="--i:${i}">${ph(im,300)}</span>`).join('')}</div>
    <span class="wordmark big">${icon('paw-print')}${BRAND.name}</span><h1 class="t-display" style="margin-top:14px">Todo tipo de patinha tem história.</h1>
    <p class="muted" style="margin-top:12px;max-width:44ch">Uma rede para pets de qualquer espécie, seus tutores e quem ama bichos. Com diário privado, comunidade e zero venda de animais.</p>
    <div class="w-cta"><button class="btn btn--accent" data-act="w-next">Criar meu perfil</button><button class="btn btn--secondary" data-act="w-demo">Ver demonstração</button></div>
    ${ACC.list.length>1?`<a class="link t-sm" href="#accounts" style="margin-top:14px;display:inline-block">Já tenho perfil neste aparelho</a>`:''}</div>`,
  ()=>`<span class="t-eye muted">Passo 1 de 5</span><h2 class="t-h1" style="margin-top:10px">Quem é você?</h2>
    <div class="w-me"><label class="w-photo"><input type="file" accept="image/*" id="wph" hidden>${W.photo?av(W.photo,'xl'):`<span class="w-ph-empty">${icon('camera')}</span>`}<span class="w-ph-l">${W.photo?'Trocar foto':'Sua foto'}</span></label>
     <div class="w-av">${AVATARS.map(a=>`<button data-act="w-av" data-id="${a}" class="${W.photo===a?'on':''}" aria-label="Usar esta foto de exemplo">${av(a,'sm')}</button>`).join('')}</div></div>
    <label class="field">Nome<input class="input" id="wn" value="${esc(W.name)}" placeholder="Como quer ser chamado(a)" autocomplete="name" maxlength="40"></label>
    <label class="field">Usuário<input class="input" id="wh" value="${esc(W.handle)}" placeholder="seu.usuario" autocomplete="off" maxlength="30"></label>
    <label class="field">Cidade (opcional)<input class="input" id="wc" value="${esc(W.city)}" placeholder="Ex.: Recife, PE" maxlength="40"></label>${nav('Continuar',!W.name.trim())}`,
  ()=>`<span class="t-eye muted">Passo 2 de 5</span><h2 class="t-h1" style="margin-top:10px">Você tem pets?</h2><p class="muted" style="margin-top:6px">Não precisa ter pet para participar.</p>
    <div class="seg seg--block" style="--n:3;--i:${['none','one','many'].indexOf(W.mode)};margin-top:16px">${[['none','Ainda não'],['one','Um'],['many','Vários']].map(([k,l])=>`<button data-act="w-mode" data-id="${k}" aria-selected="${W.mode===k}">${l}</button>`).join('')}</div>
    ${W.mode==='none'?`<div class="notice" style="margin-top:16px">${icon('heart')}<span>Ótimo! Você vai ver a comunidade, pode seguir pets, conversar e aprender antes de adotar.</span></div>`:
    `<div class="w-pets">${W.pets.map((p,i)=>`<div class="pet-card">${p.photo?`<span class="ph-sq">${ph(p.photo,200)}</span>`:`<span class="ph-sq ph-empty">${icon(SP_PICK.find(x=>x[0]===p.species)?.[2]||'paw-print')}</span>`}<div class="grow"><b>${esc(p.name)}</b><span>${esc(p.speciesLabel)} · ${esc(p.breed)} · ${esc(p.age)}</span></div><button class="icon-btn" data-act="w-del" data-id="${i}" aria-label="Remover ${esc(p.name)}">${icon('trash-2')}</button></div>`).join('')}</div>
    ${petForm()}`}${nav('Continuar',W.mode!=='none'&&!W.pets.length)}`,
  ()=>`<span class="t-eye muted">Passo 3 de 5</span><h2 class="t-h1" style="margin-top:10px">O que você quer ver?</h2><p class="muted" style="margin-top:6px">Toque para ocultar uma espécie em todo o app: feed, buscas, sugestões e notificações. Ideal para fobias.</p>
    <div class="chips" style="margin-top:16px">${Object.entries(SPECIES).map(([k,s])=>`<button class="chip ${W.block.includes(k)?'off':''}" data-act="w-block" data-id="${k}" aria-pressed="${!W.block.includes(k)}">${icon(s.icon)}${s.label}</button>`).join('')}</div>${nav()}`,
  ()=>`<span class="t-eye muted">Passo 4 de 5</span><h2 class="t-h1" style="margin-top:10px">Seus interesses</h2><p class="muted" style="margin-top:6px">Ajudam a sugerir pessoas e comunidades. Mude quando quiser.</p>
    <div class="chips" style="margin-top:16px">${INTERESTS.map(x=>`<button class="chip" data-act="w-int" data-id="${esc(x)}" aria-pressed="${W.interests.includes(x)}">${esc(x)}</button>`).join('')}</div>${nav()}`,
  ()=>`<span class="t-eye muted">Passo 5 de 5</span><h2 class="t-h1" style="margin-top:10px">Privacidade</h2><p class="muted" style="margin-top:6px">Começa protegida. Diário e dados de saúde são sempre privados.</p>
    <div class="list" style="margin-top:16px"><div class="row"><div class="grow"><b>Perfil público</b><span>Visitantes veem seu perfil e pets públicos</span></div><button class="switch" role="switch" aria-checked="${W.pub}" data-act="w-pub" aria-label="Perfil público"></button></div>
    <div class="row"><div class="grow"><b>Local aproximado nos posts</b><span>Bairro ou parque, nunca endereço</span></div><button class="switch" role="switch" aria-checked="${W.approx}" data-act="w-approx" aria-label="Local aproximado"></button></div></div>
    <div class="notice" style="margin-top:14px">${icon('shield-check')}<span>No ${BRAND.name} não se vende animal, ninguém compra selo e o app não faz diagnóstico.</span></div>${nav('Entrar no '+BRAND.name)}`];
 return `<div class="welcome step-${s}">${s>0?dots:''}<div class="w-pane" key="${s}">${panes[s]()}</div></div>`;};
function petForm(){const d=W.draft||(W.draft={name:'',species:'',breed:'',age:'',unit:'anos',photo:'',other:''});
 return `<div class="card w-form"><b class="t-h3">${W.pets.length?'Adicionar outro pet':'Seu pet'}</b>
  <label class="w-photo sm"><input type="file" accept="image/*" id="wpp" hidden>${d.photo?`<span class="ph-sq">${ph(d.photo,200)}</span>`:`<span class="w-ph-empty">${icon('camera')}</span>`}<span class="w-ph-l">${d.photo?'Trocar':'Foto (opcional)'}</span></label>
  <label class="field">Nome<input class="input" id="wpn" value="${esc(d.name)}" placeholder="Ex.: Mel" maxlength="30"></label>
  <span class="field">Espécie</span><div class="sp-grid">${SP_PICK.map(([k,l,ic])=>`<button data-act="w-sp" data-id="${k}" aria-pressed="${d.species===k}">${icon(ic)}<span>${l}</span></button>`).join('')}</div>
  ${d.species==='other'?`<label class="field">Qual espécie?<input class="input" id="wpo" value="${esc(d.other)}" placeholder="Ex.: furão, chinchila, calopsita"></label>`:''}
  <label class="field">Raça, variedade ou morfo<input class="input" id="wpb" value="${esc(d.breed)}" placeholder="SRD, mestiço, não sei…" maxlength="40"></label>
  <div class="field">Idade<div class="age-row"><input class="input" id="wpa" type="number" min="0" max="80" inputmode="numeric" value="${esc(d.age)}" placeholder="0"><div class="seg" style="--n:2;--i:${d.unit==='meses'?1:0}"><button data-act="w-unit" data-id="anos" aria-selected="${d.unit==='anos'}">anos</button><button data-act="w-unit" data-id="meses" aria-selected="${d.unit==='meses'}">meses</button></div></div></div>
  <button class="btn btn--block" data-act="w-add" style="margin-top:12px">${icon('plus')}Adicionar ${d.name?esc(d.name):'pet'}</button></div>`;}
function wRead(){const g=id=>$('#'+id)?.value;if(W.step===1){W.name=g('wn')??W.name;W.handle=(g('wh')??W.handle);W.city=g('wc')??W.city;}
 if(W.step===2&&W.draft){const d=W.draft;d.name=g('wpn')??d.name;d.breed=g('wpb')??d.breed;d.age=g('wpa')??d.age;d.other=g('wpo')??d.other;}}
function wRender(){wRead();const y=scrollY;render();scrollTo({top:y});wBind();}
function wBind(){const n=$('#wn');if(n){n.addEventListener('input',()=>{const h=$('#wh');if(h&&!h.dataset.touched)h.value=n.value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'.').replace(/^\.|\.$/g,'');const btn=$('[data-act=w-next]');btn&&(btn.disabled=!n.value.trim());});$('#wh').addEventListener('input',e=>e.target.dataset.touched=1);}
 $('#wph')?.addEventListener('change',async e=>{try{W.photo=await readImage(e.target.files[0],400,.85);wRender();}catch(err){toast('Não deu para abrir esta imagem','image-off');}});
 $('#wpp')?.addEventListener('change',async e=>{try{wRead();W.draft.photo=await readImage(e.target.files[0],900,.82);wRender();}catch(err){toast('Não deu para abrir esta imagem','image-off');}});
 const wpn=$('#wpn');wpn&&wpn.addEventListener('input',()=>{const b=$('[data-act=w-add]');if(b)b.lastChild.textContent='Adicionar '+(wpn.value||'pet');});}
ACT['w-next']=()=>{wRead();if(W.step===1&&!W.name.trim())return;if(W.step===2&&W.mode!=='none'&&!W.pets.length){toast('Adicione seu pet ou escolha "Ainda não"','paw-print');return;}
 if(W.step===5){finishWelcome();return;}W.step++;wRender();scrollTo({top:0});};
ACT['w-back']=()=>{wRead();W.step=Math.max(0,W.step-1);wRender();scrollTo({top:0});};
ACT['w-demo']=()=>{switchAccount('demo');S.onboarded=true;save();};
ACT['w-av']=(e,b,id)=>{wRead();W.photo=id;wRender();};
ACT['w-mode']=(e,b,id)=>{wRead();W.mode=id;wRender();};
ACT['w-sp']=(e,b,id)=>{wRead();W.draft.species=id;wRender();};
ACT['w-unit']=(e,b,id)=>{wRead();W.draft.unit=id;wRender();};
ACT['w-del']=(e,b,id)=>{wRead();W.pets.splice(+id,1);wRender();};
ACT['w-add']=()=>{wRead();const d=W.draft;if(!d.name.trim()){toast('Dê um nome ao pet','paw-print');$('#wpn')?.focus();return;}if(!d.species){toast('Escolha a espécie (ou Outro)','paw-print');return;}
 const spLabel=d.species==='other'?(d.other.trim()||'Outro'):SP_PICK.find(x=>x[0]===d.species)[1];const n=parseInt(d.age,10);
 const age=isNaN(n)?'Idade não informada':`${n} ${n===1?d.unit.replace(/s$/,'').replace('mese','mês'):d.unit}`;
 W.pets.push({name:d.name.trim(),species:d.species==='other'?'other':d.species,speciesLabel:spLabel,breed:d.breed.trim()||'Não informado',age,photo:d.photo});
 if(W.mode==='one'&&W.pets.length>1)W.mode='many';W.draft=null;wRender();toast(`${d.name.trim()} adicionado(a)`,'paw-print');};
ACT['w-block']=(e,b,id)=>{wRead();W.block=W.block.includes(id)?W.block.filter(x=>x!==id):[...W.block,id];wRender();};
ACT['w-int']=(e,b,id)=>{W.interests=W.interests.includes(id)?W.interests.filter(x=>x!==id):[...W.interests,id];b.setAttribute('aria-pressed',W.interests.includes(id));};
ACT['w-pub']=(e,b)=>{W.pub=!W.pub;b.setAttribute('aria-checked',W.pub);};
ACT['w-approx']=(e,b)=>{W.approx=!W.approx;b.setAttribute('aria-checked',W.approx);};
if(!SPECIES.other)SPECIES.other={label:'Outros',one:'Outro',icon:'sparkles'};
function finishWelcome(){const id='u'+Date.now().toString(36);const photo=W.photo||AVATARS[0];
 ACC.list.push({id,name:W.name.trim(),photo});ACC.current=id;saveAcc();S=load();
 const handle=(W.handle||W.name).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9._]+/g,'.').replace(/^\.|\.$/g,'')||'tutor';
 S.profile={name:W.name.trim(),handle,photo,city:W.city.trim(),bio:W.pets.length?`Tutor(a) de ${W.pets.map(p=>p.name).join(', ')}.`:'Ainda sem pet, aqui para aprender e curtir.',cover:W.pets.find(p=>p.photo)?.photo||P.goldenGrass,interests:W.interests};
 S.myPets=W.pets.map((p,i)=>({id:`${id}_p${i}`,name:p.name,species:SPECIES[p.species]?p.species:'other',breed:p.breed,age:p.age,sex:'Não informado',photo:p.photo||{dog:P.goldenPup,cat:P.catPaw,bird:P.parakeet,fish:P.goldfish,rabbit:P.rabbitW,rodent:P.hamster,reptile:P.iguana,snake:P.python,amphibian:P.frog,farm:P.horseW}[p.species]||P.paw,bio:'',traits:[],vis:'public',followers:0}));
 S.blocked=W.block;S.profilePublic=W.pub;S.approxLocation=W.approx;S.onboarded=true;S.following={thor:1,neve:1};S.notifSeen=Date.now();save();
 applyAccount();W=null;location.hash='#home';
 setTimeout(()=>notify({icon:'paw-print',text:`Bem-vindo(a) ao ${BRAND.name}, ${S.profile.name.split(' ')[0]}! Publique a primeira foto pelo botão +.`}),900);
 setTimeout(()=>notify({user:'marina',text:'começou a seguir você',href:'#u/marina'}),5200);
 setTimeout(()=>notify({user:'gustavo',text:'enviou: Oi! Bem-vindo(a) 🐾',href:'#chat/gustavo'}),9800);
 S.chats.gustavo=[{f:'them',t:'Oi! Bem-vindo(a) ao PetBook 🐾 Qualquer dúvida, chama.',at:Date.now()+9000}];save();}

/* ---------- Ajustes ---------- */
V.settings=()=>{const myPets=Object.values(PETS).filter(isMine),me=USERS.me;
 const sw=(k,label,sub,ic,col)=>`<div class="row"><span class="ico" style="background:${col}">${icon(ic)}</span><div class="grow"><b>${label}</b>${sub?`<span>${sub}</span>`:''}</div><button class="switch" role="switch" aria-checked="${!!S[k]}" data-act="toggle" data-id="${k}" aria-label="${label}"></button></div>`;
 const go=(act,label,sub,ic,col,href)=>`<${href?`a href="${href}"`:`button data-act="${act}"`} class="row"><span class="ico" style="background:${col}">${icon(ic)}</span><div class="grow"><b>${label}</b>${sub?`<span>${sub}</span>`:''}</div><span class="trail">${icon('chevron-right')}</span></${href?'a':'button'}>`;
 const seg=(k,opts)=>{const i=Math.max(0,opts.findIndex(o=>o[0]===S[k]));return `<div class="seg seg--block" style="--n:${opts.length};--i:${i}">${opts.map(([v,l])=>`<button data-act="pref" data-k="${k}" data-id="${v}" aria-selected="${S[k]===v}">${l}</button>`).join('')}</div>`;};
 return setI([
 `<div class="hero-h"><h1 class="t-display">Ajustes</h1></div>`,
 `<button class="list row profile-row" data-act="edit-profile">${av(me.photo,'lg',me.name)}<div class="grow"><b class="t-h3">${esc(me.name)}</b><span>@${esc(me.handle)} · Editar perfil, foto e bio</span></div><span class="trail">${icon('chevron-right')}</span></button>`,
 `<div class="set-group"><h3>Convidar e testar</h3><div class="list">
   ${go('invite','Convidar pessoas','Link e QR para criarem o perfil delas','user-plus','#0071E3')}
   ${go('feedback','Enviar feedback','Bug, ideia ou ajuste de layout','message-square-heart','#FF9F0A')}
   ${go('changelog',`Novidades da versão ${BRAND.version}`,'O que mudou nesta versão de teste','sparkles','#5E5CE6')}
   ${go('','Apresentação da ideia','A visão do PetBook em 12 cenas','presentation','#FF2D55','../apresentacao/')}
   ${go('','Trocar ou criar perfil',`${ACC.list.length} ${ACC.list.length===1?'perfil':'perfis'} neste aparelho`,'users','#8E8E93','#accounts')}
   ${go('','Rever boas-vindas','Refazer o cadastro inicial','rotate-ccw','#34C759','#welcome')}</div></div>`,
 `<div class="set-group"><h3>Privacidade</h3><div class="list">
  ${sw('profilePublic','Perfil público','Visitantes veem seu perfil e pets públicos','globe','#0071E3')}
  ${sw('showPetCount','Mostrar quantidade de pets','Pets ocultos nunca entram na contagem','hash','#5E5CE6')}
  ${sw('approxLocation','Local aproximado nos posts','Bairro ou parque, nunca endereço','map-pin','#34C759')}
  ${go('preview-visitor','Ver como visitante','Confira o que outras pessoas veem','eye','#8E8E93')}
  ${go('access-log','Acessos a dados sensíveis','Quem viu o diário e quando','history','#FF9F0A')}</div></div>`,
 myPets.length?`<div class="set-group"><h3>Visibilidade de cada pet</h3><div class="list">${myPets.map(p=>`<button class="row" data-act="cycle-vis" data-id="${p.id}">${av(p.photo,'sm',p.name)}<div class="grow"><b>${esc(p.name)}${p.memorial?' · memorial':''}</b><span>${esc(p.breed)} · ${esc(p.age)}</span></div><span class="vis">${icon(VIS[petVis(p)][1])}${VIS[petVis(p)][0]}</span></button>`).join('')}</div>
  <p>Toque para alternar. Um pet em "Somente eu" não aparece em busca, sugestões, marcações, notificações, contagens nem na API.</p></div>`:'',
 `<div class="set-group"><h3>Mensagens</h3><div class="card pad-sm"><p class="t-sm muted" style="margin:0 4px 10px">Quem pode enviar mensagem para você</p>${seg('dmFrom',[['all','Todos'],['followers','Quem eu sigo'],['none','Ninguém']])}</div></div>`,
 `<div class="set-group"><h3>Espécies ocultas</h3><div class="card pad"><div class="chips">${Object.entries(SPECIES).map(([k,s])=>`<button class="chip ${blocked(k)?'off':''}" aria-pressed="${!blocked(k)}" data-act="block" data-id="${k}">${icon(s.icon)}${s.label}</button>`).join('')}</div></div>
  <p>Riscadas ficam fora do feed, das miniaturas, das recomendações e das notificações.</p></div>`,
 `<div class="set-group"><h3>Notificações</h3><div class="list">
  ${sw('lostAlerts','Pets desaparecidos perto de mim','Usa só sua região aproximada','radar','#FF3B30')}
  ${sw('vaccineReminders','Lembretes de vacinas e cuidados','','syringe','#0071E3')}
  ${sw('newFollowers','Novos seguidores','','user-plus','#5E5CE6')}
  ${go('test-notif','Testar notificação','Mostra uma pílula no topo','bell-ring','#FF9F0A')}</div></div>`,
 `<div class="set-group"><h3>Aparência</h3><div class="card pad-sm stack-y">
   <p class="t-sm muted">Tema</p>${seg('theme',[['light','Claro'],['dark','Escuro'],['system','Automático']])}
   <p class="t-sm muted">Efeito de vidro (blur)</p>${seg('glass',[['soft','Suave'],['normal','Padrão'],['strong','Intenso']])}
   <p class="t-sm muted">Tamanho do texto</p>${seg('textSize',[['normal','Padrão'],['large','Grande']])}</div>
   <div class="list" style="margin-top:10px">${sw('reduceMotion','Reduzir movimento','Desliga animações e transições','move','#8E8E93')}</div></div>`,
 `<div class="set-group"><h3>Profissional</h3><div class="list">${go('','Veterinários verificados','Perfis fictícios de demonstração','stethoscope','#248A3D','#vets')}${go('','Painel veterinário','Pedidos de ajuda compartilhados por tutores','clipboard-list','#30B0C7','#vet')}</div></div>`,
 `<div class="set-group"><h3>Seus dados (LGPD)</h3><div class="list">
  ${go('export','Exportar meus dados','Arquivo JSON com tudo deste perfil','download','#8E8E93')}
  <button class="row" data-act="reset"><span class="ico" style="background:#FF3B30">${icon('trash-2')}</span><div class="grow"><b class="danger">Apagar dados deste perfil</b><span>Volta ao estado inicial</span></div></button>
  ${ACC.current&&ACC.current!=='demo'?`<button class="row" data-act="delete-acc"><span class="ico" style="background:#FF3B30">${icon('user-x')}</span><div class="grow"><b class="danger">Excluir este perfil</b><span>Remove perfil, pets e posts deste aparelho</span></div></button>`:''}</div></div>`,
 `<p class="muted t-sm about">${BRAND.name} · versão de teste ${BRAND.version}<br>Fotos: Unsplash. Pessoas, marcas, lojas e CRMVs são fictícios.<br>Os dados ficam só neste aparelho.</p>`].filter(Boolean));};
ACT.pref=(e,b)=>{const k=b.dataset.k,v=b.dataset.id;S[k]=v;save();
 const run=()=>{applyPrefs();rerender();};if(k==='theme'&&document.startViewTransition)document.startViewTransition(run);else run();};
ACT.toggle=(e,b,id)=>{S[id]=!S[id];save();b.setAttribute('aria-checked',S[id]);if(id==='reduceMotion')applyPrefs();};
function applyPrefs(){applyTheme();const h=document.documentElement;h.dataset.glass=S.glass||'normal';h.dataset.text=S.textSize||'normal';h.dataset.motion=S.reduceMotion?'reduce':'full';}
ACT['delete-acc']=()=>{if(!confirm('Excluir este perfil, seus pets e posts deste aparelho? Não dá para desfazer.'))return;const id=ACC.current;try{localStorage.removeItem(KEY())}catch(e){}
 ACC.list=ACC.list.filter(a=>a.id!==id);ACC.current='demo';saveAcc();S=load();applyAccount();location.hash='#accounts';toast('Perfil excluído','user-x');};
ACT['edit-profile']=()=>{const me=USERS.me,demo=!ACC.current||ACC.current==='demo';let photo=me.photo;
 sheet(`<h2 class="t-h2">Editar perfil</h2>
  <label class="w-photo" style="margin-top:14px"><input type="file" accept="image/*" id="eph" hidden><span id="epv">${av(photo,'xl')}</span><span class="w-ph-l">Trocar foto</span></label>
  <label class="field">Nome<input class="input" id="en" value="${esc(me.name)}" maxlength="40"></label>
  <label class="field">Bio<textarea class="input" id="eb" rows="3" maxlength="160" style="height:auto;padding:12px 16px;resize:none">${esc(me.bio)}</textarea></label>
  <label class="field">Cidade<input class="input" id="ec" value="${esc(me.city)}" maxlength="40"></label>
  ${demo?`<p class="muted t-sm" style="margin-top:8px">Este é o perfil de demonstração. As mudanças valem só neste aparelho.</p>`:''}
  <button class="btn btn--accent btn--block" style="margin-top:14px" id="es2">Salvar</button>`,el=>{
  $('#eph',el).addEventListener('change',async e=>{try{photo=await readImage(e.target.files[0],400,.85);$('#epv',el).innerHTML=av(photo,'xl');}catch(err){toast('Não deu para abrir esta imagem','image-off');}});
  $('#es2',el).onclick=()=>{const pr={...(S.profile||{handle:me.handle,cover:me.cover}),name:$('#en',el).value.trim()||me.name,bio:$('#eb',el).value.trim(),city:$('#ec',el).value.trim(),photo};
   if(demo){Object.assign(USERS.me,pr);Object.assign(DEMO_ME,pr);S.demoProfile=pr;}else{S.profile=pr;const a=ACC.list.find(x=>x.id===ACC.current);if(a){a.name=pr.name;a.photo=photo;saveAcc();}applyAccount();}
   save();closeSheet();setTimeout(rerender,240);toast('Perfil atualizado');};});};

/* ---------- Convidar, feedback, novidades ---------- */
function qrSVG(text){try{const q=qrcode(0,'M');q.addData(text);q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true});}catch(e){return '';}}
ACT.invite=()=>{const msg=`Estou testando o ${BRAND.name}, uma rede social para pets de qualquer espécie. Crie o perfil do seu pet e me conta o que achou: ${BRAND.url}`;
 sheet(`<h2 class="t-h2">Convidar pessoas</h2><p class="muted t-sm" style="margin-top:4px">Mande o link para quem você quer que teste. Cada pessoa cria o próprio perfil no aparelho dela.</p>
  <div class="invite"><div class="qr">${qrSVG(BRAND.url)}</div><div><b>${BRAND.name} · versão ${BRAND.version}</b><p class="muted t-sm" style="word-break:break-all;margin-top:4px">${BRAND.url}</p></div></div>
  <div class="stack-y" style="margin-top:14px"><a class="btn btn--block" style="background:#25D366;color:#fff" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${icon('message-circle')}Enviar pelo WhatsApp</a>
  <div class="two"><button class="btn btn--secondary" data-act="copy-invite">${icon('copy')}Copiar convite</button><button class="btn btn--secondary" data-act="share-invite">${icon('share')}Mais opções</button></div></div>
  <p class="muted t-sm" style="margin-top:12px">Versão de teste: não há servidor, então perfis e posts ficam só no aparelho de cada pessoa. Nada é compartilhado entre testadores ainda.</p>`);
 ACT['copy-invite']=()=>{copyText(msg);toast('Convite copiado','copy');};
 ACT['share-invite']=()=>{if(navigator.share)navigator.share({title:BRAND.name,text:msg,url:BRAND.url}).catch(()=>{});else{copyText(msg);toast('Convite copiado','copy');}};};
ACT.feedback=()=>{let kind='Ideia';sheet(`<h2 class="t-h2">Enviar feedback</h2><p class="muted t-sm" style="margin-top:4px">Conte o que achou. Seu texto abre pronto para enviar; nada é enviado sem você confirmar.</p>
  <div class="chips" style="margin-top:14px" id="fk">${['Bug','Ideia','Layout','Outro'].map(k=>`<button class="chip" data-k="${k}" aria-pressed="${k===kind}">${k}</button>`).join('')}</div>
  <textarea class="input" id="ft" rows="5" style="height:auto;padding:12px 16px;margin-top:12px;resize:none" placeholder="Ex.: na tela de mensagens, o botão ficou atrás do teclado…" maxlength="1500"></textarea>
  <div class="stack-y" style="margin-top:12px"><button class="btn btn--block" id="fwa">${icon('message-circle')}Enviar pelo WhatsApp</button><div class="two"><button class="btn btn--secondary" id="fgh">${icon('mail')}Enviar por e-mail</button><button class="btn btn--secondary" id="fcp">${icon('copy')}Copiar</button></div></div>`,el=>{
  $('#fk',el).addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;kind=b.dataset.k;$$('[data-k]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));});
  const body=()=>`[${BRAND.name} ${BRAND.version}] ${kind}\n\n${$('#ft',el).value.trim()}\n\nTela: ${location.hash||'#home'} · ${innerWidth}x${innerHeight}`;
  const ok=()=>{if(!$('#ft',el).value.trim()){toast('Escreva seu feedback','pencil');$('#ft',el).focus();return false;}return true;};
  $('#fwa',el).onclick=()=>{if(ok())open(`https://wa.me/?text=${encodeURIComponent(body())}`,'_blank','noopener');};
  $('#fgh',el).onclick=()=>{if(ok())location.href=`mailto:?subject=${encodeURIComponent(`[${BRAND.name}] ${kind}`)}&body=${encodeURIComponent(body())}`;};
  $('#fcp',el).onclick=()=>{if(ok()){copyText(body());toast('Feedback copiado','copy');}};});};
ACT.changelog=()=>sheet(`<h2 class="t-h2">Novidades da versão ${BRAND.version}</h2><ul class="clog">
 <li><b>Novo nome:</b> ${BRAND.name}.</li><li><b>Cadastro inicial</b> e vários perfis no mesmo aparelho.</li><li><b>Publicar fotos</b> da galeria ou câmera, com reações simuladas da comunidade.</li>
 <li><b>Reações:</b> patinha, 😂, 😍, 😮 e 😢. <b>Republicar</b> com ou sem comentário.</li><li><b>Mensagens</b> privadas, com envio de posts e fotos.</li><li><b>Veterinários</b> verificados (fictícios) e painel de pedidos.</li>
 <li><b>Risadas:</b> vídeos e fotos engraçadas.</li><li><b>Stories</b> em sequência, com pausa ao segurar.</li><li><b>Notificações</b> em pílula no topo.</li><li><b>Ajustes:</b> intensidade do vidro, tamanho do texto, reduzir movimento e convites para testadores.</li></ul>`);

/* ---------- Diário: protege estados vazios de perfis novos ---------- */
const _diary=V.diary;V.diary=r=>{const mine=Object.values(PETS).filter(p=>isMine(p)&&!p.memorial);
 if(!mine.length)return setI([`<div class="hero-h"><span class="lockline">${icon('lock')}Privado · só você vê</span><h1 class="t-display" style="margin-top:12px">Diário</h1></div>`,empty('notebook-pen','Nenhum pet ainda','O diário guarda vacinas, peso, sintomas e consultas de cada pet. Só você vê.',`<button class="btn" data-act="add-pet" style="margin-top:14px">${icon('plus')}Adicionar pet</button>`)]);
 if(!PETS[diaryPet]||!isMine(PETS[diaryPet]))diaryPet=mine[0].id;const D=DIARY[diaryPet];if(D&&D.weight.length<2){const keep=D.weight;D.weight=keep.length?[keep[0],keep[0]]:[0,0];const html=_diary(r);D.weight=keep;return html.replace(/<svg class="spark"[\s\S]*?<\/svg>/,`<p class="muted t-sm" style="margin-top:12px">Sem registros de peso ainda. Use “Registrar” para começar.</p>`);}
 return _diary(r);};
/* Lembrete da tela Hoje usa o primeiro pet do perfil atual. */
const _home=V.home;V.home=r=>{let html=_home(r);const p=Object.values(PETS).find(x=>isMine(x)&&!x.memorial&&DIARY[x.id]);
 if(!p)return html.replace(/<a[^>]*href="#diary"[^>]*class="glass-card remind[^"]*"[^>]*>[\s\S]*?<\/a>/,'');
 if(p.id!=='bento'){const n=DIARY[p.id].next;html=html.replace(/(<a[^>]*href="#diary"[^>]*class="glass-card remind[^"]*"[^>]*>)[\s\S]*?<\/a>/,`$1${ph(p.photo,200)}<div class="grow"><span class="t-eye muted">Lembrete · privado</span><div class="t-h3" style="margin-top:6px">${esc(n.title)} · ${esc(p.name)}</div><div class="muted t-sm">${esc(n.when)}</div></div>${icon('chevron-right','faint')}</a>`);}
 return html;};

/* ---------- Adicionar pet (perfil atual) ---------- */
ACT['add-pet']=()=>{let d={name:'',species:'',breed:'',age:'',unit:'anos',photo:''};
 sheet(`<h2 class="t-h2">Adicionar pet</h2><p class="muted t-sm" style="margin-top:4px">Qualquer espécie. Não achou? Use "Outro". Nada bloqueia o cadastro.</p>
  <label class="w-photo sm" style="margin-top:12px"><input type="file" accept="image/*" id="ap" hidden><span id="apv"><span class="w-ph-empty">${icon('camera')}</span></span><span class="w-ph-l">Foto</span></label>
  <label class="field">Nome<input class="input" id="an" maxlength="30" placeholder="Ex.: Mel"></label>
  <span class="field">Espécie</span><div class="sp-grid" id="asp">${SP_PICK.map(([k,l,ic])=>`<button data-k="${k}" aria-pressed="false">${icon(ic)}<span>${l}</span></button>`).join('')}</div>
  <label class="field">Raça, variedade ou morfo<input class="input" id="ab" placeholder="SRD, mestiço, não sei…" maxlength="40"></label>
  <div class="field">Idade<div class="age-row"><input class="input" id="aa" type="number" min="0" max="80" inputmode="numeric" placeholder="0"><div class="seg" id="aun" style="--n:2;--i:0"><button data-u="anos" aria-selected="true">anos</button><button data-u="meses">meses</button></div></div></div>
  <button class="btn btn--accent btn--block" style="margin-top:14px" id="asv">Adicionar</button>`,el=>{
  $('#ap',el).addEventListener('change',async e=>{try{d.photo=await readImage(e.target.files[0],900,.82);$('#apv',el).innerHTML=`<span class="ph-sq">${ph(d.photo,200)}</span>`;$$('#apv .ph',el).forEach(x=>x.classList.add('loaded'));}catch(err){toast('Não deu para abrir esta imagem','image-off');}});
  el.addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(k){d.species=k.dataset.k;$$('[data-k]',el).forEach(x=>x.setAttribute('aria-pressed',x===k));}
   const u=e.target.closest('[data-u]');if(u){d.unit=u.dataset.u;$('#aun',el).style.setProperty('--i',d.unit==='meses'?1:0);$$('[data-u]',el).forEach(x=>x.setAttribute('aria-selected',x===u));}});
  $('#asv',el).onclick=()=>{const name=$('#an',el).value.trim();if(!name){toast('Dê um nome ao pet','paw-print');return;}if(!d.species){toast('Escolha a espécie','paw-print');return;}
   const n=parseInt($('#aa',el).value,10),age=isNaN(n)?'Idade não informada':`${n} ${n===1?(d.unit==='anos'?'ano':'mês'):d.unit}`;
   const pet={id:'np'+Date.now().toString(36),name,species:SPECIES[d.species]?d.species:'other',breed:$('#ab',el).value.trim()||'Não informado',age,sex:'Não informado',photo:d.photo||P.paw,bio:'',traits:[],vis:'public',followers:0};
   if(!ACC.current||ACC.current==='demo'){PETS[pet.id]={...pet,owner:'me'};USERS.me.pets.push(pet.id);DEMO_PETS[pet.id]=structuredClone(PETS[pet.id]);DEMO_ME.pets=USERS.me.pets.slice();S.demoPets=[...(S.demoPets||[]),pet];}
   else S.myPets.push(pet);
   if(!save())return;applyAccount();closeSheet();setTimeout(rerender,240);toast(`${name} adicionado(a)`,'paw-print');};});};

/* ---------- Render: modo tela cheia, vídeos, contadores ---------- */
const _render=render;
render=function(){const r=parse();const bare=r.page==='welcome'||r.page==='accounts';
 document.documentElement.dataset.page=r.page;
 if(bare){applyPrefs();$('#app').innerHTML=`<main id="main" class="bare view">${V[r.page](r)}</main>`;document.title=`${TITLES[r.page]} · ${BRAND.name}`;lucide.createIcons();
  $$('.ph img').forEach(img=>{if(img.complete&&img.naturalWidth)img.parentNode.classList.add('loaded')});if(r.page==='welcome')wBind();return;}
 _render();document.title=(TITLES[r.page]?TITLES[r.page]+' · ':'')+BRAND.name;
 if(r.page==='chat'&&r.id)bindThread(r.id);watchVideos();updateBell();};
const _go=go;go=function(){closePicker();_go();};

/* ---------- Boot ---------- */
function bootApp(){
 if(S.demoProfile&&(!ACC.current||ACC.current==='demo')){Object.assign(DEMO_ME,S.demoProfile);}
 if(S.demoPets&&(!ACC.current||ACC.current==='demo'))S.demoPets.forEach(p=>{DEMO_PETS[p.id]={...p,owner:'me'};if(!DEMO_ME.pets.includes(p.id))DEMO_ME.pets.push(p.id);});
 applyAccount();applyPrefs();
 const first=!localStorage.getItem(ACC_KEY);
 if(first&&!location.hash.match(/^#(post|pet|u|lost)\//)){saveAcc();location.replace('#welcome');}
 render();
 if(!first&&!sessionStorage.getItem('pb-hello')){sessionStorage.setItem('pb-hello','1');
  setTimeout(()=>notify({user:'lara',text:'reagiu 😍 a uma foto que você salvou',href:'#pet/neve'}),7000);}
}
