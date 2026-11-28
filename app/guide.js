'use strict';
/* PetBook — Guia "Quero ter um pet": teste de rotina, biblioteca de raças, lista de desejos e chat com o Guia.
   As pontuações são tendências gerais de orientação, não garantias: cada animal é um indivíduo. */
USERS.guia={id:'guia',name:'Guia PetBook',handle:'guia',photo:P.paw,bio:'Assistente automático do PetBook. Ajuda a pensar na rotina antes de adotar. Não substitui conversa com veterinário ou abrigo.',city:'',cover:P.goldenGrass,pets:[],bot:true};

/* e=energia, a=tolerância a ficar só, s=espaço, c=cuidados, $=custo, x=experiência (1 baixo · 3 alto) */
const GP=[
 ['srd-cao','Cão SRD adulto (adoção)','dog',P.streetDog,2,2,2,1,2,1,'Temperamento adulto já conhecido; abrigos e ONGs ajudam a escolher o par certo.','Converse com o abrigo sobre energia e convivência antes de levar.'],
 ['srd-gato','Gato SRD adulto (adoção)','cat',P.catBW,1,3,1,1,1,1,'Adapta-se bem a apartamento e lida melhor com horas sozinho.','Telas nas janelas, brincadeira diária e caixa de areia limpa. Gato também precisa de interação.'],
 ['beagle','Beagle','dog',P.beagle,3,1,2,1,2,2,'Alegre e sociável; olfato fortíssimo.','Precisa de passeios longos e não gosta de ficar só: pode latir e uivar.'],
 ['golden','Golden Retriever','dog',P.golden,3,1,3,2,3,1,'Dócil, ótimo com famílias.','Muito exercício, muito pelo e porte grande.'],
 ['labrador','Labrador Retriever','dog',P.labTongue,3,1,3,1,3,1,'Amigável e treinável.','Energia alta, especialmente até uns 3 anos.'],
 ['frenchie','Bulldog francês','dog',P.frenchie,1,2,1,1,3,1,'Pouco espaço e pouco exercício.','Braquicefálico: sofre no calor e pode ter problemas respiratórios; custos veterinários tendem a ser altos.'],
 ['shihtzu','Shih-tzu','dog',P.shihtzu,1,2,1,3,2,1,'Companheiro tranquilo para apartamento.','Pelagem pede escovação frequente e tosa.'],
 ['poodle','Poodle (toy ou mini)','dog',P.whiteDog,2,2,1,3,2,1,'Inteligente, solta pouco pelo.','Tosa regular e estímulo mental.'],
 ['border','Border Collie','dog',P.collie,3,1,3,2,2,3,'Muito inteligente e atlético.','Precisa de trabalho mental e físico diário; entediado, cria problemas.'],
 ['pastor','Pastor-alemão','dog',P.gsd,3,1,3,2,3,2,'Leal e protetor.','Socialização desde cedo, exercício e espaço.'],
 ['york','Yorkshire terrier','dog',P.jack,2,2,1,3,2,1,'Pequeno e esperto.','Pelagem exige cuidado; pode latir bastante.'],
 ['corgi','Corgi Pembroke','dog',P.corgi,2,1,2,2,2,2,'Brincalhão e sociável.','Solta pelo e precisa controlar o peso.'],
 ['husky','Husky siberiano','dog',P.samoyed,3,1,3,2,3,3,'Bonito e cheio de energia.','Muita energia, foge com facilidade, sofre com calor intenso.'],
 ['persa','Gato persa','cat',P.exoticCat,1,3,1,3,2,1,'Calmo e caseiro.','Escovação diária e atenção a olhos e respiração.'],
 ['mainecoon','Maine coon','cat',P.catFluffy,2,2,2,2,2,1,'Grande, sociável, "cão em forma de gato".','Porte grande e pelagem longa.'],
 ['siames','Siamês','cat',P.catSky,2,1,1,1,1,1,'Muito comunicativo e afetuoso.','Vocaliza bastante e não gosta de muito tempo sozinho.'],
 ['coelho','Coelho doméstico','rabbit',P.rabbitW,2,1,2,2,2,2,'Afetuoso e curioso.','Precisa de espaço solto diário, feno à vontade e de preferência companhia da mesma espécie. Vive 8 a 12 anos.'],
 ['porquinho','Porquinho-da-índia (em dupla)','rodent',P.guinea,1,2,1,2,1,1,'Comunicativo e dócil.','Deve viver em pelo menos dois; precisa de vitamina C na dieta.'],
 ['hamster','Hamster-sírio','rodent',P.hamster,1,3,1,1,1,1,'Pouco espaço e baixo custo.','Noturno e solitário; pode não gostar de colo. Vive cerca de 2 anos.'],
 ['calopsita','Calopsita','bird',P.parakeet,2,1,1,2,1,1,'Sociável, aprende assobios.','Precisa de convivência diária e voo seguro dentro de casa; pode ser barulhenta.'],
 ['canario','Canário-doméstico','bird',P.canary,1,3,1,1,1,1,'Canto bonito e manejo simples.','Pouca interação de colo; gaiola ampla e limpa.'],
 ['aquario','Aquário de água doce','fish',P.goldfish,1,3,1,2,2,2,'Relaxante, sem barulho, ótimo para quem tem alergia.','Ciclagem da água, manutenção semanal e energia elétrica constante.'],
 ['betta','Betta','fish',P.clown,1,3,1,1,1,1,'Bonito e de manejo simples.','Aquário com aquecedor e filtro suave; nada de aquário pequeno demais.'],
 ['gecko','Gecko-leopardo','reptile',P.iguana,1,3,1,1,2,2,'Quieto, pouco espaço, bom para alérgicos.','Exige origem legalizada, aquecimento e alimentação com insetos.'],
 ['piton','Píton-real','snake',P.python,1,3,1,1,2,3,'Calma e silenciosa.','Origem legalizada obrigatória, terrário seguro e veterinário de exóticos. Come presas.'],
 ['jabuti','Jabuti (com documentação)','reptile',P.tortoise,1,3,2,2,2,2,'Tranquilo e longevo.','Vive décadas; precisa de sol, espaço e documentação de origem.'],
 ['minipig','Mini pig','farm',P.pig,2,1,3,2,3,3,'Inteligente e afetuoso.','Cresce mais do que o esperado, precisa de espaço e de veterinário de grandes animais.']
].map(([id,name,sp,img,e,a,s,c,cost,x,pro,adapt])=>({id,name,sp,img,e,a,s,c,cost,x,pro,adapt}));
const FURRY=['dog','cat','rabbit','rodent','farm'];
const GQ=[
 {k:'away',q:'Quantas horas por dia a casa fica vazia?',o:[[3,'Até 4 h'],[2,'De 4 a 8 h'],[1,'Mais de 8 h']]},
 {k:'home',q:'Onde você mora?',o:[[1,'Apartamento pequeno'],[2,'Apartamento ou casa sem quintal'],[3,'Casa com quintal']]},
 {k:'time',q:'Quanto tempo por dia para passear e brincar?',o:[[1,'Menos de 30 min'],[2,'30 a 60 min'],[3,'Mais de 1 hora']]},
 {k:'exp',q:'Qual sua experiência com pets?',o:[[1,'Seria o primeiro'],[2,'Já tive'],[3,'Tenho bastante']]},
 {k:'budget',q:'Quanto cabe por mês no orçamento?',o:[[1,'Até R$ 150'],[2,'R$ 150 a 400'],[3,'Mais de R$ 400']]},
 {k:'care',q:'Tempo para escovar, limpar e cuidar?',o:[[1,'Pouco'],[2,'Médio'],[3,'Gosto de cuidar']]},
 {k:'allergy',q:'Alguém em casa tem alergia a pelos?',o:[[1,'Sim'],[0,'Não'],[0,'Não sei']]},
 {k:'want',q:'O que você espera do pet?',o:[['close','Companhia grudada'],['indep','Mais independente'],['watch','Observar e cuidar']]}];

function scoreGuide(A){const out=GP.map(p=>{let pen=0;const pros=[],cons=[];
 const alone=A.away||2;if(p.a<4-alone){pen+=(4-alone-p.a)*2.5;cons.push('Fica pouco tempo sozinho(a) bem');}else if(alone===1&&p.a===3)pros.push('Lida melhor com a casa vazia');
 if(p.s>(A.home||2)){pen+=(p.s-(A.home||2))*2;cons.push('Pede mais espaço do que você tem');}else if(p.s===1)pros.push('Cabe bem em espaço pequeno');
 if(p.e>(A.time||2)){pen+=(p.e-(A.time||2))*2;cons.push('Precisa de mais exercício diário');}else if(p.e<=(A.time||2))pros.push('Energia compatível com seu tempo');
 if(p.x>(A.exp||1)){pen+=(p.x-(A.exp||1))*1.5;cons.push('Melhor para quem tem mais experiência');}
 if(p.cost>(A.budget||2)){pen+=(p.cost-(A.budget||2))*1.5;cons.push('Custos tendem a passar do orçamento');}else pros.push('Cabe no orçamento estimado');
 if(p.c>(A.care||2)){pen+=(p.c-(A.care||2));cons.push('Mais cuidados com pelagem ou ambiente');}
 if(A.allergy===1&&FURRY.includes(p.sp)){pen+=3;cons.push('Pode agravar alergia a pelos');}else if(A.allergy===1)pros.push('Sem pelos: melhor para alérgicos');
 if(A.want==='close'&&['dog','cat','bird','rabbit'].includes(p.sp))pen-=1.5;
 if(A.want==='indep'&&p.a===3)pen-=1.5;if(A.want==='watch'&&['fish','reptile','snake','amphibian','bird'].includes(p.sp))pen-=2;
 if(A.want==='close'&&['fish','reptile','snake'].includes(p.sp)){pen+=2;cons.push('Pouca interação de colo');}
 if(p.id.startsWith('srd'))pen-=.8;
 return {...p,score:Math.max(8,Math.min(98,Math.round(96-pen*7))),pros:pros.slice(0,3),cons:cons.slice(0,3)};});
 return out.sort((a,b)=>b.score-a.score);}
const answered=A=>A&&GQ.every(q=>A[q.k]!==undefined);

/* ---------- Tela do Guia ---------- */
V.guide=r=>{const tab=r.id||'teste',tabs=[['teste','Teste da rotina'],['racas','Raças e espécies'],['quero','Quero ter']];const ti=tabs.findIndex(t=>t[0]===tab);
 const body=tab==='racas'?breedsPane():tab==='quero'?wishPane():quizPane();
 return setI([`<div class="hero-h"><span class="t-eye muted">Antes de adotar</span><h1 class="t-display">Quero ter um pet</h1></div>`,
  `<div class="seg seg--block" style="--n:3;--i:${Math.max(0,ti)}">${tabs.map(([k,l])=>`<a href="#guide/${k}"${k===tab?' aria-current="page"':''}>${l}</a>`).join('')}</div>`,
  `<div class="guide-body">${body}</div>`]);};
function quizPane(){const A=S.guideA||{};
 if(answered(A)&&!V.guide.redo)return resultsHTML(A);
 return `<p class="muted" style="margin:18px 0 6px;max-width:56ch">Oito perguntas sobre a sua rotina. A gente sugere perfis de animais e explica o motivo, com o grau de incerteza. Prefere conversar? <a class="link" href="#chat/guia">Fale com o Guia</a>.</p>
  ${GQ.map((q,i)=>`<div class="gq card"><b class="t-h3"><span class="gq-n">${i+1}</span>${esc(q.q)}</b><div class="chips" style="margin-top:12px">${q.o.map(([v,l])=>`<button class="chip" data-act="gq" data-k="${q.k}" data-id="${v}" aria-pressed="${A[q.k]!==undefined&&String(A[q.k])===String(v)&&(A[q.k+'_l']===l)}" data-l="${esc(l)}">${esc(l)}</button>`).join('')}</div></div>`).join('')}
  <button class="btn btn--accent btn--block" style="margin-top:18px" data-act="gq-done"${answered(A)?'':' disabled'}>Ver sugestões</button>`;}
function resultsHTML(A){const res=scoreGuide(A),top=res.slice(0,6);if(!top.some(p=>p.id.startsWith('srd')))top.splice(5,1,res.find(p=>p.id==='srd-cao'));
 return `<div class="notice" style="margin-top:18px">${icon('info')}<span>Sugestões baseadas em tendências gerais. Cada animal é único: idade, história e personalidade mudam tudo. Converse com abrigos e veterinários antes de decidir.</span></div>
  <div class="g-res">${top.map(p=>`<article class="g-card"><span class="g-img">${ph(p.img,500,'',p.name)}</span><div class="g-b"><div class="g-top"><b class="t-h3">${esc(p.name)}</b><span class="g-score" style="--v:${p.score}"><i></i>${p.score}%</span></div>
   <p class="t-sm" style="color:var(--ink-2)">${esc(p.pro)}</p>
   ${p.pros.length?`<ul class="g-l ok">${p.pros.map(x=>`<li>${icon('check')}${esc(x)}</li>`).join('')}</ul>`:''}
   ${p.cons.length?`<ul class="g-l warn">${p.cons.map(x=>`<li>${icon('triangle-alert')}${esc(x)}</li>`).join('')}</ul>`:''}
   <p class="muted t-sm"><b>O que adaptar:</b> ${esc(p.adapt)}</p>
   <div class="two" style="margin-top:10px"><button class="btn btn--sm ${wished(p.name)?'btn--secondary':''}" data-act="wish" data-id="${esc(p.name)}">${icon(wished(p.name)?'heart-off':'heart')}${wished(p.name)?'Na lista':'Quero ter'}</button><button class="btn btn--sm btn--secondary" data-act="breed-search" data-id="${esc(p.name.split(' (')[0])}">${icon('search')}Ver mais</button></div></div></article>`).join('')}</div>
  <div class="two" style="margin-top:16px"><button class="btn btn--secondary" data-act="gq-redo">${icon('rotate-ccw')}Refazer teste</button><button class="btn" data-act="guide-send">${icon('send')}Enviar para um chat</button></div>
  <p class="muted t-sm" style="margin-top:12px">Para tutores com rotina corrida: o Guia sugere adaptações para o pet que você já tem, nunca substituição. Mudanças persistentes de comportamento pedem avaliação profissional.</p>`;}
const wished=n=>(S.wish||[]).includes(n);
function breedsPane(){const q=V.guide.q||'',g=V.guide.g||'all';
 return `<label class="search" style="margin-top:18px">${icon('search')}<input id="bq" class="input" placeholder="Buscar raça, espécie ou nome científico" value="${esc(q)}" autocomplete="off"></label>
  <div class="rail" style="margin-top:12px;padding-block:2px"><button class="chip" data-act="bg" data-id="all" aria-pressed="${g==='all'}">Todas</button>${Object.entries(SPECIES).filter(([k])=>BREEDS.some(b=>b[1]===k)).map(([k,s])=>`<button class="chip" data-act="bg" data-id="${k}" aria-pressed="${g===k}">${icon(s.icon)}${s.label}</button>`).join('')}</div>
  <div id="blist" class="list" style="margin-top:14px">${breedRows(q,g)}</div>
  <p class="muted t-sm" style="margin-top:10px">Biblioteca inicial (${BREEDS.length} entradas, em revisão). Estar na lista não significa que a posse é permitida: espécies silvestres e exóticas exigem origem legal. Não achou? Cadastre como "Outro".</p>`;}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function breedRows(q,g){const nq=norm(q);const list=BREEDS.filter(([n,sp])=>(g==='all'||sp===g)&&(!nq||norm(n).includes(nq)));
 return list.slice(0,80).map(([n,sp])=>`<div class="row"><button class="row-main" data-act="breed" data-id="${esc(n)}"><span class="ico" style="background:var(--fill);color:var(--ink)">${icon(SPECIES[sp]?.icon||'paw-print')}</span><div class="grow"><b>${esc(n)}</b><span>${esc(SPECIES[sp]?.one||'')}</span></div></button><button class="icon-btn" data-act="wish" data-id="${esc(n)}" aria-label="${wished(n)?'Remover da lista':'Quero ter'}">${icon('heart',wished(n)?'filled':'')}</button></div>`).join('')+(list.length>80?`<p class="row muted t-sm">Mais ${list.length-80} resultados. Refine a busca.</p>`:'')||`<p class="row muted">Nada encontrado. Você pode cadastrar qualquer espécie como "Outro".</p>`;}
function wishPane(){const w=S.wish||[];
 return w.length?`<div class="list" style="margin-top:18px">${w.map(n=>{const p=GP.find(x=>x.name===n);const b=BREEDS.find(x=>x[0]===n);const sp=p?.sp||b?.[1];
  return `<div class="row">${p?`<span class="sq lg">${ph(p.img,200)}</span>`:`<span class="ico" style="background:var(--fill);color:var(--ink)">${icon(SPECIES[sp]?.icon||'heart')}</span>`}<button class="row-main" data-act="breed" data-id="${esc(n)}"><div class="grow"><b>${esc(n)}</b><span>${esc(SPECIES[sp]?.one||'Pet')}</span></div></button><button class="icon-btn" data-act="wish" data-id="${esc(n)}" aria-label="Remover">${icon('x')}</button></div>`;}).join('')}</div>
  <button class="btn btn--block" style="margin-top:14px" data-act="guide-send">${icon('send')}Enviar minha lista para um chat</button>`
 :empty('heart','Sua lista está vazia','Marque "Quero ter" no teste ou na biblioteca de raças.',`<a class="btn" style="margin-top:14px" href="#guide/teste">Fazer o teste</a>`);}
ACT.gq=(e,b)=>{const A=S.guideA=S.guideA||{};const k=b.dataset.k,v=b.dataset.id;A[k]=isNaN(+v)?v:+v;A[k+'_l']=b.dataset.l;save();
 $$(`[data-act=gq][data-k="${k}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));const d=$('[data-act=gq-done]');if(d)d.disabled=!answered(A);};
ACT['gq-done']=()=>{V.guide.redo=false;rerender();scrollTo({top:0,behavior:'smooth'});};
ACT['gq-redo']=()=>{V.guide.redo=true;S.guideA={};save();rerender();};
ACT.wish=(e,b,id)=>{S.wish=S.wish||[];const on=!S.wish.includes(id);S.wish=on?[...S.wish,id]:S.wish.filter(x=>x!==id);save();toast(on?`${id} na sua lista "Quero ter"`:'Removido da lista',on?'heart':'heart-off');
 const r=parse();if(r.page==='guide'&&(r.id==='quero'||!r.id||r.id==='teste'))rerender();else{b.innerHTML=icon('heart',on?'filled':'');lucide.createIcons();}};
ACT.bg=(e,b,id)=>{V.guide.g=id;$$('[data-act=bg]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#blist').innerHTML=breedRows(V.guide.q||'',id);lucide.createIcons();};
ACT['breed-search']=(e,b,id)=>{V.guide.q=id;V.guide.g='all';location.hash='#guide/racas';};
document.addEventListener('input',e=>{if(e.target.id==='bq'){V.guide.q=e.target.value;$('#blist').innerHTML=breedRows(V.guide.q,V.guide.g||'all');lucide.createIcons();}});
ACT.breed=(e,b,id)=>{const p=GP.find(x=>x.name===id||norm(x.name).startsWith(norm(id)));const br=BREEDS.find(x=>x[0]===id);const sp=p?.sp||br?.[1];
 const related=visiblePosts().filter(x=>{const pet=PETS[x.pet];return pet&&norm(pet.breed).includes(norm(id.split(' (')[0]).slice(0,10));}).slice(0,6);
 const lvl=n=>['','Baixa','Média','Alta'][n];
 sheet(`${p?`<div class="sheet-media" style="aspect-ratio:16/10">${ph(p.img,900,'',p.name)}</div>`:''}<span class="t-eye muted" style="display:block;margin-top:16px">${esc(SPECIES[sp]?.one||'Pet')}</span><h2 class="t-h2" style="margin-top:8px">${esc(id)}</h2>
  ${p?`<p style="margin-top:8px">${esc(p.pro)}</p><div class="g-meters">${[['Energia',p.e],['Tolerância a ficar só',p.a],['Espaço',p.s],['Cuidados',p.c],['Custo',p.cost],['Experiência',p.x]].map(([l,v])=>`<div><span class="muted t-sm">${l}</span><b>${lvl(v)}</b><i style="--v:${v}"></i></div>`).join('')}</div>
   <p class="muted t-sm" style="margin-top:10px"><b>Atenção:</b> ${esc(p.adapt)}</p>`:`<p class="muted" style="margin-top:8px">Ficha detalhada em construção. Dados só entram com fonte verificável; campos desconhecidos ficam em branco, nunca inventados.</p>`}
  <div class="notice" style="margin-top:12px">${icon('scale')}<span>Estar no catálogo não autoriza posse, comércio ou transporte. Prefira adoção responsável.</span></div>
  ${related.length?`<p class="t-eye muted" style="margin:16px 0 10px">Na comunidade</p><div class="pgrid">${related.map(x=>`<button data-act="comments" data-id="${x.id}">${ph(x.img,300)}</button>`).join('')}</div>`:''}
  <div class="two" style="margin-top:14px"><button class="btn ${wished(id)?'btn--secondary':''}" data-act="wish" data-id="${esc(id)}">${icon('heart')}${wished(id)?'Na lista':'Quero ter'}</button><a class="btn btn--secondary" href="#chat/guia">${icon('message-circle')}Perguntar ao Guia</a></div>`);};
ACT['guide-send']=()=>{const A=S.guideA||{};const names=answered(A)?scoreGuide(A).slice(0,3).map(p=>p.name):[];const w=S.wish||[];
 const ids=[...CHAT.ids().filter(i=>i!=='guia'),...Object.keys(USERS).filter(u=>u!=='me'&&!USERS[u].bot&&!CHAT.ids().includes(u))].slice(0,12);
 sheet(`<h2 class="t-h2">Enviar para um chat</h2><p class="muted t-sm" style="margin-top:4px">${names.length?`Suas sugestões: ${esc(names.join(', '))}.`:''} ${w.length?`Lista "Quero ter": ${esc(w.slice(0,4).join(', '))}${w.length>4?'…':''}.`:''}</p>
  <div class="share-grid">${ids.map(id=>`<button class="share-p" data-gs="${id}">${av(USERS[id].photo,'lg',USERS[id].name)}<span>${esc(USERS[id].name.split(' ')[0])}</span></button>`).join('')}</div>`,el=>{
  el.addEventListener('click',e=>{const b=e.target.closest('[data-gs]');if(!b||b.classList.contains('sent'))return;CHAT.send(b.dataset.gs,'',{guide:{top:names,wish:w.slice(0,6)}});b.classList.add('sent');b.querySelector('span').textContent='Enviado';toast('Enviado','send');});});};

/* ---------- Chat com o Guia (bot) ---------- */
const _ids=CHAT.ids.bind(CHAT);CHAT.ids=function(){const l=_ids().filter(i=>i!=='guia');return ['guia',...l];};
const _thread=CHAT.thread.bind(CHAT);CHAT.thread=function(id){if(id!=='guia')return _thread(id);
 if(!S.chats.guia||!S.chats.guia.length){S.chats.guia=[{f:'them',t:'Oi! Eu sou o Guia do PetBook 🐾 Posso ajudar você a pensar em qual pet combina com a sua rotina, ou buscar raças e espécies.',at:Date.now()-1000},{f:'them',t:'Vamos começar? '+GQ[0].q,at:Date.now(),q:0}];save();}
 return S.chats.guia;};
const _reply=CHAT.replyLater.bind(CHAT);CHAT.replyLater=function(id){if(id==='guia')return guiaFree();_reply(id);};
function guiaSay(msgs,delay=900){const open=()=>parse().page==='chat'&&parse().id==='guia';if(open())$('#typing')?.removeAttribute('hidden');
 setTimeout(()=>{msgs.forEach((m,i)=>S.chats.guia.push({f:'them',at:Date.now()+i,...m}));S.chatRead.guia=Date.now()+5;save();if(open())renderThread('guia');else notify({user:'guia',text:'respondeu sua pergunta',href:'#chat/guia'});},delay);}
function guiaFree(){const last=(S.chats.guia||[]).slice(-1)[0]?.t||'',n=norm(last);
 const hit=BREEDS.filter(([b])=>n.includes(norm(b).split(' ')[0])&&norm(b).split(' ')[0].length>3).slice(0,4);
 if(hit.length)guiaSay([{t:`Encontrei na biblioteca: ${hit.map(h=>h[0]).join(', ')}. Toque para ver a ficha.`,links:hit.map(h=>h[0])}]);
 else if(/apart|pequen|espaco/.test(n))guiaSay([{t:'Para espaço pequeno costumam funcionar bem: gato adulto, cães pequenos e calmos (adulto SRD é ótima opção), porquinhos-da-índia em dupla, aquário ou betta. O mais importante é o tempo que você tem por dia.'}]);
 else if(/tempo|trabalh|fora|sozinh/.test(n))guiaSay([{t:'Se a casa fica vazia muitas horas, gatos adultos, aquários e alguns pets de observação lidam melhor. Cães costumam sofrer sozinhos por muito tempo: passeador, creche ou alguém em casa ajudam.'}]);
 else if(/alerg/.test(n))guiaSay([{t:'Com alergia a pelos, peixes, répteis com origem legal e algumas aves podem ser alternativas. Antes de adotar um mamífero, vale testar o convívio e falar com um médico.'}]);
 else if(/teste|refaz|comec|recome/.test(n)){S.guideChat={};guiaSay([{t:GQ[0].q,q:0}]);}
 else guiaSay([{t:'Posso fazer o teste da rotina com você (8 perguntas rápidas) ou buscar uma raça. É só escrever o nome, ou tocar abaixo.',quick:[['__restart','Fazer o teste'],['__breeds','Buscar raças']]}]);}
function guiaAnswer(qi,val,label){S.guideA=S.guideA||{};const q=GQ[qi];S.guideA[q.k]=isNaN(+val)?val:+val;S.guideA[q.k+'_l']=label;
 S.chats.guia.push({f:'me',t:label,at:Date.now()});S.chats.guia.forEach(m=>{if(m.q===qi)m.done=true;});save();renderThread('guia');
 if(qi+1<GQ.length)guiaSay([{t:GQ[qi+1].q,q:qi+1}],700);
 else{const top=scoreGuide(S.guideA).slice(0,3);guiaSay([{t:'Pronto! Pela sua rotina, estes perfis parecem combinar mais. Lembre: são tendências, cada animal é um indivíduo.'},{guideRes:top.map(p=>p.id)},{t:'Quer enviar o resultado para alguém ou salvar na lista "Quero ter"?',quick:[['__send','Enviar para um chat'],['__full','Ver resultado completo'],['__restart','Refazer']]}],1100);}}
/* Quebra a renderização de bolhas para mensagens do Guia (perguntas com respostas rápidas e cartões). */
const _bubble=bubble;bubble=function(m){
 if(m.guideRes)return `<div class="g-mini">${m.guideRes.map(id=>{const p=GP.find(x=>x.id===id);const sc=scoreGuide(S.guideA||{}).find(x=>x.id===id);return p?`<button data-act="breed" data-id="${esc(p.name)}">${ph(p.img,300)}<b>${esc(p.name)}</b><span>${sc?sc.score:''}% de afinidade</span></button>`:''}).join('')}</div>`;
 if(m.guide)return `<div class="g-share"><b>${icon('heart')} Pets que eu quero ter</b>${m.guide.top?.length?`<span>Sugestões do teste: ${esc(m.guide.top.join(', '))}</span>`:''}${m.guide.wish?.length?`<span>Minha lista: ${esc(m.guide.wish.join(', '))}</span>`:''}<a class="link t-sm" href="#guide/quero">Abrir no Guia</a></div>`;
 let h=_bubble(m);
 if(m.q!==undefined&&!m.done)h+=`<div class="quick">${GQ[m.q].o.map(([v,l])=>`<button data-act="gqa" data-q="${m.q}" data-id="${v}" data-l="${esc(l)}">${esc(l)}</button>`).join('')}</div>`;
 if(m.quick)h+=`<div class="quick">${m.quick.map(([v,l])=>`<button data-act="gqq" data-id="${v}">${esc(l)}</button>`).join('')}</div>`;
 if(m.links)h+=`<div class="quick">${m.links.map(l=>`<button data-act="breed" data-id="${esc(l)}">${esc(l)}</button>`).join('')}</div>`;
 return h;};
ACT.gqa=(e,b)=>guiaAnswer(+b.dataset.q,b.dataset.id,b.dataset.l);
ACT.gqq=(e,b,id)=>{if(id==='__restart'){S.guideA={};S.chats.guia.push({f:'me',t:'Fazer o teste',at:Date.now()});save();renderThread('guia');guiaSay([{t:GQ[0].q,q:0}],600);}
 else if(id==='__send')ACT['guide-send']();else if(id==='__full'){V.guide.redo=false;location.hash='#guide/teste';}else if(id==='__breeds')location.hash='#guide/racas';};

/* Entradas para o Guia: Descobrir e menu do perfil. */
TITLES.guide='Quero ter um pet';NAV.guide='explore';PUSH.push('guide');
const _explore=V.explore;V.explore=r=>_explore(r).replace(/(<label[^>]*class="search"[^>]*>)/,`<div class="promo-row"><a class="promo" href="#guide">${icon('heart-handshake')}<div><b>Quero ter um pet</b><span>Teste da rotina e raças</span></div></a><a class="promo" href="#videos">${icon('laugh')}<div><b>Risadas</b><span>Vídeos e fotos engraçadas</span></div></a><a class="promo" href="#vets">${icon('stethoscope')}<div><b>Veterinários</b><span>Perfis verificados</span></div></a></div>$1`);
