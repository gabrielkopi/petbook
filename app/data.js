'use strict';
/* Dados de demonstração. Pessoas, pets, marcas e lojas são fictícios; fotos do Unsplash (licença Unsplash). */
const U=(id,w=900)=>`https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
const P={ // fotos de pets
 beagle:'1543466835-00a7907e9de1',pug:'1517849845537-4d257902454a',catBW:'1514888286974-6c03e2ca1dba',catOrange:'1573865526739-10659fec78a5',
 frenchie:'1583511655857-d19b40a7a54e',goldenPup:'1552053831-71594a27632d',catPaw:'1592194996308-7b43878e84a6',hamster:'1425082661705-1834bfd09dca',
 guinea:'1548767797-d8c844163c4c',corgiPup:'1537151625747-768eb6cf92b2',catStairs:'1495360010541-f48722b34f7d',catSky:'1574158622682-e40e69881006',
 collie:'1587300003388-59208cc962cb',labTongue:'1518717758536-85ae29035b6d',jack:'1561037404-61cd46aa615b',handsCat:'1415369629372-26f2fe60c467',
 goldenForest:'1544568100-847a948585b9',catDog:'1450778869180-41d0601e046e',beachDog:'1530281700549-e82e7bf110d6',rabbitW:'1585110396000-c9ffd4e4b308',
 rabbitLop:'1535241749838-299277b6305f',streetDog:'1477884213360-7e9d7dcc1e48',exoticCat:'1513245543132-31f507417b26',cavalier:'1560807707-8cc77767d783',
 goldenOwner:'1516734212186-a967f81ad0d7',kibble:'1589924691995-400dc9ecc119',frenchieBack:'1583337130417-3346a1be7dee',whiteDog:'1534361960057-19889db9621e',
 corgiYork:'1548199973-03cce0bbc87b',walker:'1494947665470-20322015e3a8',samoyed:'1529429617124-95b109e86bb8',logDogs:'1556866261-8763a7662333',
 goldenPup2:'1507146426996-ef05306b995a',goldenPup3:'1576201836106-db1758fd1c97',catLay:'1511044568932-338cba0ad803',catFluffy:'1526336024174-e58f5cdd8e13',
 golden:'1558788353-f76d92427f16',samoyed2:'1596492784531-6e6eb5ea9993',pugRed:'1517423440428-a5a00ad493e8',catBed:'1541781774459-bb2af2f05b55',
 dachs:'1588943211346-0908a1fb0b01',kittens:'1570018144715-43110363d70a',dogToy:'1591946614720-90a587da4a36',corgiHeart:'1612536057832-2ff7ead58194',
 frenchieY:'1583512603805-3cc6b41f3edb',corgi:'1597633425046-08f5110420b5',pupDark:'1586671267731-da2cf3ceeb80'
};
const F={ // retratos de tutores
 marina:'1494790108377-be9c29b29330',rafael:'1500648767791-00dcc994a43e',clara:'1438761681033-6461ffad8d80',diego:'1507003211169-0a1dd7228f2d',
 yumi:'1534528741775-53994a69daeb',bruno:'1506794778202-cad84cf45f1d',helena:'1544005313-94ddf0286df2',ana:'1531123897727-8f129e1688ce',
 bia:'1517841905240-472988babdf9',theo:'1539571696357-5a69c17a67c6',lara:'1524504388940-b1c1722653e1',caio:'1552058544-f2b08422138a'
};

const SPECIES={dog:{label:'Cães',one:'Cão',icon:'dog'},cat:{label:'Gatos',one:'Gato',icon:'cat'},rabbit:{label:'Coelhos',one:'Coelho',icon:'rabbit'},
 rodent:{label:'Roedores',one:'Roedor',icon:'squirrel'},bird:{label:'Aves',one:'Ave',icon:'bird'},reptile:{label:'Répteis',one:'Réptil',icon:'turtle'},
 fish:{label:'Peixes',one:'Peixe',icon:'fish'},spider:{label:'Aracnídeos',one:'Aracnídeo',icon:'bug'}};

const USERS={
 me:{id:'me',name:'Gabriel',handle:'gabriel',photo:F.theo,bio:'Pai do Bento e da Luna. Café, trilhas leves e muita bolinha.',city:'São Paulo, SP',cover:P.goldenForest,pets:['bento','luna','amendoim','mel']},
 marina:{id:'marina',name:'Marina Costa',handle:'marina.e.thor',photo:F.marina,bio:'Thor, golden de 3 anos, e eu. Parques de BH aos fins de semana.',city:'Belo Horizonte, MG',cover:P.golden,pets:['thor']},
 rafael:{id:'rafael',name:'Rafael Lima',handle:'rafa.pug',photo:F.rafael,bio:'Dois pugs, zero silêncio.',city:'Curitiba, PR',cover:P.pugRed,pets:['pipoca','feijao']},
 clara:{id:'clara',name:'Clara Nunes',handle:'clarinha.gatos',photo:F.clara,bio:'Três gatas resgatadas. Adote, não compre.',city:'Rio de Janeiro, RJ',cover:P.kittens,pets:['tangerina','nina','olivia']},
 diego:{id:'diego',name:'Diego Ramos',handle:'diego.collie',photo:F.diego,bio:'Border collie e praia. Agility aos sábados.',city:'Florianópolis, SC',cover:P.beachDog,pets:['zeca']},
 yumi:{id:'yumi',name:'Yumi Tanaka',handle:'yumi.coelhos',photo:F.yumi,bio:'Coelhos são gatos de orelha comprida. Prove o contrário.',city:'São Paulo, SP',cover:P.rabbitLop,pets:['algodao','toffee']},
 helena:{id:'helena',name:'Dra. Helena Prado',handle:'dra.helena.vet',photo:F.helena,bio:'Médica-veterinária. Dermatologia de cães e gatos. Conteúdo educativo, sem diagnóstico por aqui.',city:'Campinas, SP',cover:P.goldenOwner,pets:['sushi'],vet:{crmv:'CRMV-SP 00000 (demo)',area:'Dermatologia'}},
 bruno:{id:'bruno',name:'Bruno Alves',handle:'bruno.frenchie',photo:F.bruno,bio:'Biscoito tem mais roupa do que eu.',city:'Porto Alegre, RS',cover:P.frenchieY,pets:['biscoito']},
 ana:{id:'ana',name:'Ana Beatriz',handle:'ana.e.os.porquinhos',photo:F.ana,bio:'Porquinhos-da-índia, feno e muita conversa.',city:'Recife, PE',cover:P.guinea,pets:['paçoca','quindim']},
 lara:{id:'lara',name:'Lara Mendes',handle:'lara.samoieda',photo:F.lara,bio:'Uma nuvem chamada Neve.',city:'Gramado, RS',cover:P.samoyed2,pets:['neve']},
 caio:{id:'caio',name:'Caio Ferraz',handle:'caio.adestra',photo:F.caio,bio:'Adestrador com reforço positivo. Dicas toda semana.',city:'Goiânia, GO',cover:P.logDogs,pets:['brisa']},
 bia:{id:'bia',name:'Bia Rocha',handle:'bia.corgi',photo:F.bia,bio:'Corgi, café e pão de queijo.',city:'São Paulo, SP',cover:P.corgi,pets:['duquesa']}
};

const PETS={
 bento:{id:'bento',owner:'me',name:'Bento',species:'dog',breed:'Beagle',age:'4 anos',sex:'Macho',photo:P.beagle,bio:'Farejador oficial da casa. Nunca recusou um petisco.',traits:['Brincalhão','Comilão','Ama crianças'],vis:'public',followers:1284},
 luna:{id:'luna',owner:'me',name:'Luna',species:'cat',breed:'SRD',age:'2 anos',sex:'Fêmea',photo:P.catBW,bio:'Resgatada em 2024. Dona do sofá.',traits:['Curiosa','Independente','Ronrona alto'],vis:'public',followers:812},
 amendoim:{id:'amendoim',owner:'me',name:'Amendoim',species:'rodent',breed:'Hamster-sírio',age:'1 ano',sex:'Macho',photo:P.hamster,bio:'Corre 5 km por noite na rodinha.',traits:['Noturno','Bochechudo'],vis:'private',followers:0},
 mel:{id:'mel',owner:'me',name:'Mel',species:'dog',breed:'Golden Retriever',age:'2009 – 2023',sex:'Fêmea',photo:P.goldenPup3,bio:'A primeira. Para sempre.',traits:['Doce','Paciente'],vis:'followers',memorial:true,followers:0},
 thor:{id:'thor',owner:'marina',name:'Thor',species:'dog',breed:'Golden Retriever',age:'3 anos',sex:'Macho',photo:P.golden,bio:'Nadador nas horas vagas.',traits:['Dócil','Ativo'],vis:'public',followers:5321},
 pipoca:{id:'pipoca',owner:'rafael',name:'Pipoca',species:'dog',breed:'Pug',age:'5 anos',sex:'Fêmea',photo:P.pug,bio:'Ronca mais que o Rafael.',traits:['Dorminhoca'],vis:'public',followers:2210},
 feijao:{id:'feijao',owner:'rafael',name:'Feijão',species:'dog',breed:'Pug',age:'3 anos',sex:'Macho',photo:P.pugRed,bio:'Fashionista.',traits:['Agitado'],vis:'public',followers:1904},
 tangerina:{id:'tangerina',owner:'clara',name:'Tangerina',species:'cat',breed:'SRD laranja',age:'3 anos',sex:'Fêmea',photo:P.catOrange,bio:'Caçadora de raios de sol.',traits:['Carinhosa'],vis:'public',followers:3480},
 nina:{id:'nina',owner:'clara',name:'Nina',species:'cat',breed:'SRD tigrada',age:'4 anos',sex:'Fêmea',photo:P.catStairs,bio:'Observa tudo da escada.',traits:['Tímida'],vis:'public',followers:1120},
 olivia:{id:'olivia',owner:'clara',name:'Olívia',species:'cat',breed:'Persa',age:'6 anos',sex:'Fêmea',photo:P.exoticCat,bio:'Cara de brava, coração mole.',traits:['Calma'],vis:'public',followers:2650},
 zeca:{id:'zeca',owner:'diego',name:'Zeca',species:'dog',breed:'Border Collie',age:'5 anos',sex:'Macho',photo:P.collie,bio:'Pastoreia gaivotas.',traits:['Inteligente','Muita energia'],vis:'public',followers:4102},
 algodao:{id:'algodao',owner:'yumi',name:'Algodão',species:'rabbit',breed:'Coelho anão',age:'2 anos',sex:'Macho',photo:P.rabbitW,bio:'Binky profissional.',traits:['Curioso'],vis:'public',followers:1530},
 toffee:{id:'toffee',owner:'yumi',name:'Toffee',species:'rabbit',breed:'Mini lop',age:'3 anos',sex:'Fêmea',photo:P.rabbitLop,bio:'Orelhas caídas, humor ótimo.',traits:['Tranquila'],vis:'public',followers:1210},
 sushi:{id:'sushi',owner:'helena',name:'Sushi',species:'cat',breed:'SRD',age:'7 anos',sex:'Macho',photo:P.catSky,bio:'Paciente número 1 da Dra. Helena.',traits:['Sereno'],vis:'public',followers:980},
 biscoito:{id:'biscoito',owner:'bruno',name:'Biscoito',species:'dog',breed:'Bulldog francês',age:'2 anos',sex:'Macho',photo:P.frenchie,bio:'Modelo de moletom.',traits:['Sociável'],vis:'public',followers:6720},
 'paçoca':{id:'paçoca',owner:'ana',name:'Paçoca',species:'rodent',breed:'Porquinho-da-índia',age:'1 ano',sex:'Macho',photo:P.guinea,bio:'Assobia quando ouve a geladeira.',traits:['Falante'],vis:'public',followers:870},
 quindim:{id:'quindim',owner:'ana',name:'Quindim',species:'rodent',breed:'Porquinho-da-índia',age:'1 ano',sex:'Fêmea',photo:P.guinea,bio:'Parceira do Paçoca.',traits:['Calma'],vis:'public',followers:640},
 neve:{id:'neve',owner:'lara',name:'Neve',species:'dog',breed:'Samoieda',age:'4 anos',sex:'Fêmea',photo:P.samoyed,bio:'Solta pelo como neve em julho.',traits:['Sorridente'],vis:'public',followers:7810},
 brisa:{id:'brisa',owner:'caio',name:'Brisa',species:'dog',breed:'SRD',age:'6 anos',sex:'Fêmea',photo:P.streetDog,bio:'Adotada em feira. Hoje ensina outros cães.',traits:['Equilibrada'],vis:'public',followers:3300},
 duquesa:{id:'duquesa',owner:'bia',name:'Duquesa',species:'dog',breed:'Corgi Pembroke',age:'3 anos',sex:'Fêmea',photo:P.corgiPup,bio:'Patinhas curtas, opiniões longas.',traits:['Mandona','Fofa'],vis:'public',followers:5102}
};

const PRODUCTS={
 racao:{id:'racao',name:'Ração Natural Frango & Arroz',brand:'NutriPata',cat:'Alimentação',price:'R$ 189,90',store:'Loja Patas & Co.',img:P.kibble,ad:false,note:'Troca de ração deve ser gradual. Converse com o veterinário.'},
 moletom:{id:'moletom',name:'Moletom Amarelo Canelado',brand:'Vira-Lata Club',cat:'Roupas',price:'R$ 79,00',store:'Vira-Lata Club',img:P.frenchie,ad:true},
 coleira:{id:'coleira',name:'Coleira Couro Vegano',brand:'Atelier Focinho',cat:'Acessórios',price:'R$ 64,90',store:'Atelier Focinho',img:P.whiteDog,ad:false},
 bolinha:{id:'bolinha',name:'Bolinha de Borracha Natural',brand:'Brinca+',cat:'Brinquedos',price:'R$ 29,90',store:'Loja Patas & Co.',img:P.dogToy,ad:false},
 arranhador:{id:'arranhador',name:'Arranhador Torre Sisal',brand:'Gato Alto',cat:'Casa',price:'R$ 249,00',store:'Gato Alto',img:P.catStairs,ad:true},
 feno:{id:'feno',name:'Feno Timothy Premium',brand:'Campo Verde',cat:'Alimentação',price:'R$ 42,00',store:'Campo Verde',img:P.rabbitW,ad:false},
 shampoo:{id:'shampoo',name:'Shampoo Pele Sensível',brand:'Banho Bom',cat:'Higiene',price:'R$ 54,90',store:'Banho Bom',img:P.samoyed2,ad:false,note:'Produto de higiene, não é tratamento. Lesões de pele pedem avaliação veterinária.'},
 caminha:{id:'caminha',name:'Caminha Nuvem Lavável',brand:'Sono Pet',cat:'Casa',price:'R$ 159,00',store:'Sono Pet',img:P.catBed,ad:true}
};

/* Posts: tempo em minutos atrás */
const POSTS=[
 {id:'p1',pet:'thor',img:P.golden,place:'Parque das Mangabeiras, BH',ago:22,likes:842,caption:'Primeiro mergulho do verão. Ele saiu da água e veio direto me abraçar molhado.',tags:[{p:'coleira',x:58,y:66}],comments:[['rafael','Thor é puro sol'],['lara','Esse sorriso!']],vis:'public'},
 {id:'p2',pet:'biscoito',img:P.frenchie,place:'Moinhos de Vento, Porto Alegre',ago:48,likes:1530,caption:'Look do dia: moletom amarelo e zero vontade de passear no frio.',tags:[{p:'moletom',x:52,y:62}],comments:[['bia','Quero um pra Duquesa'],['marina','Fashion week']],vis:'public'},
 {id:'p3',pet:'tangerina',img:P.catOrange,place:'Santa Teresa, Rio',ago:95,likes:2104,caption:'O sol entra às 9h12 na sala. Ela sabe.',tags:[{p:'caminha',x:30,y:78}],comments:[['clara','Ela não sai daí por nada'],['helena','Gato e sol: dupla perfeita']],vis:'public'},
 {id:'p4',pet:'zeca',img:P.beachDog,place:'Praia da Joaquina, Floripa',ago:180,likes:3012,caption:'Corrida de fim de tarde. Ninguém alcança.',tags:[{p:'bolinha',x:62,y:70}],comments:[['caio','Que forma!'],['diego','Ele dorme 14h depois disso']],vis:'public'},
 {id:'p5',pet:'algodao',img:P.rabbitW,place:'Vila Madalena, SP',ago:240,likes:980,caption:'Feno novo aprovado. Fez três binkies seguidos.',tags:[{p:'feno',x:40,y:80}],comments:[['ana','Os porquinhos também amam esse']],vis:'public'},
 {id:'p6',pet:'bento',img:P.beagle,place:'Parque Ibirapuera, SP',ago:300,likes:612,caption:'Farejou um piquenique a 200 metros. Missão abortada por mim.',tags:[{p:'racao',x:66,y:74}],comments:[['marina','Beagle sendo beagle'],['bia','Kkkkk']],vis:'public',mine:true},
 {id:'p7',pet:'neve',img:P.samoyed,place:'Lago Negro, Gramado',ago:420,likes:4210,caption:'Dia de banho. A casa inteira virou nuvem.',tags:[{p:'shampoo',x:46,y:70}],comments:[['lara','Aspirador pedindo socorro']],vis:'public'},
 {id:'p8',pet:'pipoca',img:P.pug,place:'Batel, Curitiba',ago:600,likes:1702,caption:'Segunda-feira resumida em um olhar.',tags:[],comments:[['rafael','Ela odeia segundas'],['bruno','Mood']],vis:'public'},
 {id:'p9',pet:'luna',img:P.catBW,place:'Pinheiros, SP',ago:720,likes:530,caption:'Ela aprendeu a abrir o armário. Precisamos conversar.',tags:[{p:'arranhador',x:24,y:70}],comments:[['clara','A Nina faz igual!']],vis:'public',mine:true},
 {id:'p10',pet:'duquesa',img:P.corgiHeart,place:'Jardins, SP',ago:900,likes:2890,caption:'Feliz aniversário de adoção, Duquesa. Três anos de bagunça.',tags:[],comments:[['marina','Parabéns!'],['diego','Que fofura']],vis:'public'},
 {id:'p11',pet:'brisa',img:P.streetDog,place:'Parque Vaca Brava, Goiânia',ago:1100,likes:1980,caption:'Dica: recompense o comportamento calmo, não só o truque. A Brisa aprendeu a esperar na porta assim.',tags:[],comments:[['me','Vou tentar com o Bento'],['helena','Ótima dica']],vis:'public'},
 {id:'p12',pet:'olivia',img:P.exoticCat,place:'Botafogo, Rio',ago:1300,likes:1660,caption:'Cara de quem está julgando seu café.',tags:[],comments:[],vis:'public'},
 {id:'p13',pet:'paçoca',img:P.guinea,place:'Boa Viagem, Recife',ago:1500,likes:1120,caption:'Café da manhã com cenoura. O assobio começou às 6h.',tags:[{p:'feno',x:60,y:78}],comments:[['yumi','Que dupla']],vis:'public'},
 {id:'p14',pet:'thor',img:P.goldenOwner,place:'Clínica Bem-Estar, BH',ago:1800,likes:760,caption:'Check-up anual feito. Vacinas em dia e muitos biscoitos de recompensa.',tags:[],comments:[['helena','Prevenção é tudo']],vis:'public'},
 {id:'p15',pet:'feijao',img:P.pugRed,place:'Curitiba, PR',ago:2200,likes:1440,caption:'Ensaio de fim de ano. Ele posou melhor que eu.',tags:[{p:'moletom',x:50,y:76}],comments:[],vis:'public'},
 {id:'p16',pet:'sushi',img:P.catSky,place:'Campinas, SP',ago:2600,likes:890,caption:'Post educativo: gato que se esconde mais que o normal merece observação. Anote no diário quando começou e procure seu veterinário.',tags:[],comments:[['clara','Muito importante'],['me','Salvei!']],vis:'public',edu:true},
 {id:'p17',pet:'toffee',img:P.rabbitLop,place:'Vila Madalena, SP',ago:3000,likes:1040,caption:'Toffee fiscalizando o jardim.',tags:[],comments:[],vis:'public'},
 {id:'p18',pet:'zeca',img:P.collie,place:'Lagoa da Conceição, Floripa',ago:3600,likes:2230,caption:'Treino de agility: 32 segundos. Recorde pessoal.',tags:[{p:'coleira',x:50,y:70}],comments:[['caio','Excelente!']],vis:'public'},
 {id:'p19',pet:'neve',img:P.samoyed2,place:'Gramado, RS',ago:4200,likes:3880,caption:'Sorriso samoieda: ativado.',tags:[],comments:[],vis:'public'},
 {id:'p20',pet:'duquesa',img:P.corgi,place:'Ibirapuera, SP',ago:5000,likes:2050,caption:'Encontro de corgis no domingo. Vinte e três bundinhas.',tags:[{p:'coleira',x:44,y:72}],comments:[['bia','Vem no próximo!']],vis:'public'},
 {id:'p21',pet:'biscoito',img:P.frenchieBack,place:'Porto Alegre, RS',ago:6000,likes:1310,caption:'Visão traseira do moletom. Sim, tem capuz.',tags:[{p:'moletom',x:55,y:60}],comments:[],vis:'public'},
 {id:'p22',pet:'tangerina',img:P.catPaw,place:'Rio de Janeiro, RJ',ago:7000,likes:1780,caption:'Pedindo petisco com educação. Às vezes.',tags:[],comments:[],vis:'public'}
];

const STORIES=['thor','biscoito','tangerina','zeca','neve','duquesa','algodao','pipoca','brisa','olivia'];

const COMMUNITIES=[
 {id:'c1',name:'Goldens do Brasil',members:'12,4 mil',img:P.goldenPup,sp:'dog'},
 {id:'c2',name:'Gatos Resgatados',members:'28,1 mil',img:P.kittens,sp:'cat'},
 {id:'c3',name:'Coelhos & Feno',members:'4,2 mil',img:P.rabbitLop,sp:'rabbit'},
 {id:'c4',name:'Reforço Positivo',members:'9,8 mil',img:P.logDogs,sp:'dog'},
 {id:'c5',name:'Pequenos Roedores',members:'3,1 mil',img:P.hamster,sp:'rodent'},
 {id:'c6',name:'Braquicefálicos: cuidados',members:'6,5 mil',img:P.pugRed,sp:'dog'}
];

const EVENTS=[
 {id:'e1',title:'Encontro de Corgis',when:'Dom, 7 dez · 9h',where:'Ibirapuera, SP (região aproximada)',img:P.corgiYork,going:48,sp:'dog',size:'Pequeno/médio'},
 {id:'e2',title:'Feira de Adoção Responsável',when:'Sáb, 13 dez · 10h',where:'Centro, Curitiba',img:P.walker,going:212,sp:'all',size:'Todos'},
 {id:'e3',title:'Caminhada Pet na Lagoa',when:'Sáb, 6 dez · 7h',where:'Lagoa da Conceição, Floripa',img:P.logDogs,going:31,sp:'dog',size:'Todos'}
];

const LOST={id:'l1',name:'Paçoquinha',species:'dog',breed:'SRD caramelo, porte pequeno',img:P.pupDark,area:'Região do Butantã, SP (raio de 2 km)',since:'há 5 h',note:'Coleira azul, atende pelo nome. Medrosa: não corra atrás.'};

const VET_REQUESTS=[
 {id:'v1',from:'marina',pet:'thor',topic:'Oftalmologia',title:'Olho lacrimejando há 3 semanas, já passou em duas consultas',area:'BH, MG',ago:'2 h'},
 {id:'v2',from:'clara',pet:'nina',topic:'Comportamento',title:'Gata se escondendo após mudança de casa',area:'Rio, RJ',ago:'5 h'},
 {id:'v3',from:'yumi',pet:'toffee',topic:'Dermatologia',title:'Queda de pelo localizada atrás das orelhas',area:'São Paulo, SP',ago:'1 dia'}
];

/* Diário privado (somente o tutor vê) */
const DIARY={
 bento:{weight:[12.8,13.1,13.0,13.4,13.6,13.3,13.5],weightUnit:'kg',next:{title:'Reforço V10',when:'em 3 dias',date:'30 nov'},
  events:[
   {t:'vacina',c:'#0071E3',date:'12 nov 2026',title:'Antirrábica',text:'Dose anual aplicada. Comprovante anexado.'},
   {t:'peso',c:'#248A3D',date:'05 nov 2026',title:'Peso: 13,5 kg',text:'Manter porções. Caminhadas de 40 min.'},
   {t:'sintoma',c:'#B8834A',date:'28 out 2026',title:'Espirros pela manhã',text:'Dia frio, 12 °C. Anotado para comentar na consulta.'},
   {t:'consulta',c:'#6E6E73',date:'15 set 2026',title:'Check-up anual',text:'Dra. Paula. Exames normais. Limpeza de ouvido recomendada.'},
   {t:'alimento',c:'#B8834A',date:'02 set 2026',title:'Troca gradual de ração',text:'Transição em 7 dias. Sem alterações intestinais.'}
  ]},
 luna:{weight:[3.6,3.7,3.8,3.8,3.9,4.0,3.9],weightUnit:'kg',next:{title:'Vermifugação',when:'em 9 dias',date:'06 dez'},
  events:[
   {t:'consulta',c:'#6E6E73',date:'20 out 2026',title:'Castração: retorno',text:'Cicatrização ótima.'},
   {t:'comportamento',c:'#B8834A',date:'01 out 2026',title:'Mais quieta após visita',text:'Voltou ao normal em 2 dias.'},
   {t:'vacina',c:'#0071E3',date:'10 ago 2026',title:'V4 felina',text:'Reforço anual.'}
  ]},
 amendoim:{weight:[148,151,155,153,156,158,157],weightUnit:'g',next:{title:'Limpeza da gaiola',when:'amanhã',date:'28 nov'},
  events:[{t:'alimento',c:'#B8834A',date:'18 nov 2026',title:'Nova mistura de sementes',text:'Aceitou bem.'}]}
};
