'use strict';
/* Expansão: mais pessoas e espécies. Pessoas, marcas e lojas fictícias; fotos Unsplash. */
Object.assign(P,{
 parakeet:'1552728089-57bdde30beb3',canary:'1591198936750-16d8e15edb9e',conure:'1555169062-013468b47731',iguana:'1504450874802-0ba2bcd9b5ae',
 python:'1585095595205-e68428a9e205',goldfish:'1524704654690-b56c05c78a00',clownAnem:'1535591273668-578e31182c4f',clown:'1567604130959-7ea7ab2a7807',
 horseW:'1598974357801-cbca100e65d3',horse:'1615796153287-98eacf0abb13',catOut:'1591824438708-ce405f36ba3d',aussie:'1601979031925-424e53b6caaa',
 pupBlue:'1587764379873-97837921fd44',hugDog:'1522276498395-f4f68f7f8454',goldenGrass:'1554456854-55a089fd4cb2',catBlanket:'1494256997604-768d1f608cac',
 goldenPup4:'1600804340584-c7db2eacf0bf',catGrey:'1506755855567-92ff770e8d00',gsd:'1589941013453-ec89f33b5e95',shihtzu:'1527526029430-319f10814151',
 tortoise:'1508455858334-95337ba25607',frog:'1559253664-ca249d4608c6',pig:'1567201080580-bfcc97dae346',catOrange2:'1543791187-df796fa11835',
 tabby:'1501706362039-c06b2d715385',pitPup:'1633722715463-d30f4f325e24',golden2:'1612024782955-49fae79e42bb',paw:'1574068468668-a05a11f871da'
});
Object.assign(F,{
 vitor:'1610041321420-a596dd14ebc9',pedro:'1547425260-76bcadfb4f2c',lucas:'1463453091185-61582044d556',camila:'1488426862026-3ee34a7d66df',
 leticia:'1489424731084-a5d8b219a5bb',antonio:'1504257432389-52343af06ae3',gustavo:'1519085360753-af0119f7cbe7',rodrigo:'1527980965255-d3b416303d12',
 fernanda:'1546961329-78bef0414d7c',larissa:'1554151228-14d9def656e4',julia:'1580489944761-15a19d654956',marcos:'1599566150163-29194dcaad36',
 sofia:'1607746882042-944635dfe10e',renata:'1573496359142-b8d87734a5a2',eduardo:'1560250097-0b93528c311a',isabela:'1508214751196-bcfd4ca60f91',tiago:'1611095973763-414019e72400'
});
Object.assign(SPECIES,{
 snake:{label:'Serpentes',one:'Serpente',icon:'worm'},
 amphibian:{label:'Anfíbios',one:'Anfíbio',icon:'droplet'},
 farm:{label:'Rurais',one:'Animal rural',icon:'wheat'}
});
const NEW_USERS=[
 ['antonio','Seu Antônio Pereira','seu.antonio.canarios','Aposentado. Acordo com canto de canário há 40 anos.','Juiz de Fora, MG','canary',['sol','manga']],
 ['leticia','Letícia Moura','leti.e.kiwi','Kiwi fala "bom dia" melhor que eu.','Salvador, BA','parakeet',['kiwi']],
 ['pedro','Pedro Henrique','pedro.repteis','Biólogo. Répteis de origem legalizada, com nota e documentação.','Campinas, SP','python',['banana','rex']],
 ['camila','Camila Freitas','cami.aquarismo','Aquário plantado e um marinho de 120 litros. Paciência é o melhor filtro.','Santos, SP','clownAnem',['dourado','coral']],
 ['rodrigo','Rodrigo Saraiva','rodrigo.e.apolo','Apolo e eu: seis anos de trilha juntos.','Brasília, DF','hugDog',['apolo']],
 ['fernanda','Fernanda Rocha','fe.no.sitio','Estudante de veterinária de grandes animais. Estrela e Trovão moram no sítio da família.','Atibaia, SP','horseW',['estrela','trovao']],
 ['lucas','Lucas Oliveira','lucas.e.pudim','Sim, porco é pet. O Pudim usa caixa de areia.','Uberlândia, MG','pig',['pudim']],
 ['julia','Júlia Andrade','ju.e.fifi','Tosa, laço e muito colo.','Fortaleza, CE','shihtzu',['fifi']],
 ['marcos','Marcos Vieira','marcos.jabuti','O Tião é mais velho que o meu casamento.','Belém, PA','tortoise',['tiao']],
 ['sofia','Sofia Lins','sofia.anfibios','Terrários e anfíbios. Umidade é amor.','Joinville, SC','frog',['pistache']],
 ['vitor','Vitor Hugo','vitor.pixel.byte','Streamer. Pixel e Byte aparecem mais na live do que eu.','São Paulo, SP','catGrey',['pixel','byte']],
 ['renata','Renata Duarte','renata.resgate','Voluntária em ONG de resgate. A Pérola foi a que ficou.','Niterói, RJ','pitPup',['perola']],
 ['eduardo','Dr. Eduardo Matos','dr.eduardo.exoticos','Médico-veterinário de silvestres e exóticos. Conteúdo educativo; consultas só presenciais.','Curitiba, PR','iguana',['faisca']],
 ['isabela','Isabela Campos','isa.goldens','Dois goldens, um quintal pequeno e muito pelo no sofá.','Ribeirão Preto, SP','goldenGrass',['sunny','bolota']],
 ['gustavo','Gustavo Reis','gustavo.quer.adotar','Ainda sem pet: apartamento pequeno e rotina corrida. Aqui para aprender antes de adotar.','São Paulo, SP','golden2',[]],
 ['larissa','Larissa Teixeira','lari.chico.nuvem','Chico laranja, Nuvem cinza. Os dois odeiam segunda.','Londrina, PR','catOrange2',['chico','nuvem']],
 ['tiago','Tiago Nogueira','tiago.home.office','Home office com estagiário de quatro patas.','Vitória, ES','pupBlue',['dengo']]
];
NEW_USERS.forEach(([id,name,handle,bio,city,cover,pets])=>{USERS[id]={id,name,handle,photo:F[id],bio,city,cover:P[cover],pets};});
USERS.eduardo.vet={crmv:'CRMV-PR 00000 (demo)',area:'Animais exóticos'};
USERS.gustavo.noPet=true;

const pet=(id,owner,name,species,breed,age,sex,photo,bio,traits,followers)=>({id,owner,name,species,breed,age,sex,photo:P[photo],bio,traits,vis:'public',followers});
[
 pet('sol','antonio','Sol','bird','Canário-doméstico','3 anos','Macho','canary','Canta às 6h, faça chuva ou faça sol.',['Cantor','Matinal'],1430),
 pet('manga','antonio','Manga','bird','Jandaia-sol (conure)','5 anos','Fêmea','conure','Grita quando a novela começa.',['Barulhenta','Carinhosa'],2210),
 pet('kiwi','leticia','Kiwi','bird','Agapornis','2 anos','Macho','parakeet','Fala "bom dia" e "cadê o biscoito".',['Falante','Curioso'],3105),
 pet('banana','pedro','Banana','snake','Píton-real · morfo banana','4 anos','Fêmea','python','Dócil, come a cada 10 dias, odeia barulho.',['Calma','Noturna'],2980),
 pet('rex','pedro','Rex','reptile','Iguana-verde','6 anos','Macho','iguana','Herbívoro convicto. Banho de sol com UVB diário.',['Observador'],1870),
 pet('dourado','camila','Dourado','fish','Kinguio oranda','3 anos','Não informado','goldfish','Reconhece a Camila pelo vidro.',['Guloso'],640),
 pet('coral','camila','Coral','fish','Peixe-palhaço','2 anos','Não informado','clownAnem','Mora numa anêmona e não aceita visitas.',['Territorial'],1290),
 pet('apolo','rodrigo','Apolo','dog','Pastor-alemão','6 anos','Macho','gsd','Guardião da casa, bobo com crianças.',['Leal','Atento'],4410),
 pet('estrela','fernanda','Estrela','farm','Cavalo · Mangalarga Marchador','9 anos','Fêmea','horseW','A mais elegante do sítio.',['Dócil','Marchadora'],2650),
 pet('trovao','fernanda','Trovão','farm','Cavalo · Crioulo','12 anos','Macho','horse','Nome de bravo, alma de pônei.',['Tranquilo'],1720),
 pet('pudim','lucas','Pudim','farm','Mini pig','2 anos','Macho','pig','Usa caixa de areia e abre a geladeira.',['Inteligente','Comilão'],5890),
 pet('fifi','julia','Fifi','dog','Shih-tzu','7 anos','Fêmea','shihtzu','Laço novo toda semana.',['Vaidosa','Dengosa'],3020),
 pet('tiao','marcos','Tião','reptile','Jabuti-piranga','31 anos','Macho','tortoise','Herdado do avô, com documentação. Ama mamão.',['Paciente','Longevo'],2380),
 pet('pistache','sofia','Pistache','amphibian','Perereca-de-olhos-vermelhos','2 anos','Não informado','frog','Dorme de dia grudado no vidro.',['Noturno'],1110),
 pet('pixel','vitor','Pixel','cat','SRD cinza','3 anos','Macho','catGrey','Deita no teclado em plena partida.',['Folgado'],6230),
 pet('byte','vitor','Byte','cat','SRD tigrado','2 anos','Macho','tabby','Derruba copos por esporte.',['Travesso'],4120),
 pet('perola','renata','Pérola','dog','SRD (mistura de pit bull)','8 meses','Fêmea','pitPup','Resgatada com 2 meses. Hoje dorme de barriga para cima.',['Carinhosa','Aprendendo'],3740),
 pet('faisca','eduardo','Faísca','dog','Pastor-australiano','1 ano','Fêmea','aussie','Acompanha o Dr. Eduardo nos plantões de domingo.',['Ativa'],1960),
 pet('sunny','isabela','Sunny','dog','Golden Retriever','5 anos','Fêmea','goldenGrass','Sorri para qualquer câmera.',['Dócil'],2870),
 pet('bolota','isabela','Bolota','dog','Golden Retriever','4 meses','Macho','goldenPup4','O novo da casa. Já roeu dois chinelos.',['Filhote'],1540),
 pet('chico','larissa','Chico','cat','SRD laranja','4 anos','Macho','catOrange2','Pose de estátua grega.',['Sociável'],2310),
 pet('nuvem','larissa','Nuvem','cat','SRD','5 anos','Fêmea','catBlanket','Vive debaixo do edredom.',['Friorenta'],1880),
 pet('dengo','tiago','Dengo','dog','SRD','1 ano','Macho','pupBlue','Participa de todas as reuniões.',['Carente','Esperto'],1290)
].forEach(p=>PETS[p.id]=p);

Object.assign(PRODUCTS,{
 uvb:{id:'uvb',name:'Lâmpada UVB 10.0 para Terrário',brand:'Terra Viva',cat:'Terrário',price:'R$ 139,00',store:'Terra Viva Répteis',img:P.iguana,ad:false,note:'Cada espécie tem necessidade própria de luz e calor. Consulte um veterinário de exóticos.'},
 sementes:{id:'sementes',name:'Mistura de Sementes para Canários',brand:'Canto Bom',cat:'Alimentação',price:'R$ 24,90',store:'Canto Bom',img:P.canary,ad:false},
 filtro:{id:'filtro',name:'Filtro Externo Silencioso 600 L/h',brand:'AquaClara',cat:'Aquarismo',price:'R$ 319,00',store:'AquaClara',img:P.goldfish,ad:true},
 escova:{id:'escova',name:'Kit Escovas de Pelagem Equina',brand:'Sítio & Cia',cat:'Higiene',price:'R$ 98,00',store:'Sítio & Cia',img:P.horseW,ad:false},
 laco:{id:'laco',name:'Laço de Cetim (kit com 6)',brand:'Fita & Focinho',cat:'Acessórios',price:'R$ 19,90',store:'Fita & Focinho',img:P.shihtzu,ad:true},
 varinha:{id:'varinha',name:'Varinha com Penas',brand:'Gato Alto',cat:'Brinquedos',price:'R$ 34,90',store:'Gato Alto',img:P.tabby,ad:false},
 peitoral:{id:'peitoral',name:'Peitoral Anti-puxão',brand:'Atelier Focinho',cat:'Acessórios',price:'R$ 119,00',store:'Atelier Focinho',img:P.gsd,ad:false}
});

const post=(id,petId,img,place,ago,likes,caption,tags,comments,extra)=>Object.assign({id,pet:petId,img:P[img],place,ago,likes,caption,tags:tags||[],comments:comments||[],vis:'public'},extra||{});
POSTS.push(
 post('q1','sol','canary','São Mateus, Juiz de Fora',35,1190,'Seis da manhã em ponto. Despertador nenhum ganha dele.',[{p:'sementes',x:50,y:84}],[['leticia','O Kiwi responderia na hora'],['antonio','Ele nunca atrasa']]),
 post('q2','kiwi','parakeet','Rio Vermelho, Salvador',70,2480,'Aprendeu a falar "cadê o biscoito". Agora fala o dia todo.',[],[['antonio','A Manga só grita'],['gustavo','Que coisa mais linda']]),
 post('q3','banana','python','Campinas, SP',130,1640,'Morfo banana, 4 anos, origem legalizada. Pergunte o que quiser sobre manejo responsável.',[{p:'uvb',x:30,y:22}],[['eduardo','Ótimo exemplo de manejo'],['sofia','Que cor linda']]),
 post('q4','apolo','hugDog','Parque Nacional, Brasília',160,3920,'Seis anos de trilha e ele ainda me espera em cada curva.',[{p:'peitoral',x:62,y:80}],[['marina','Que foto!'],['caio','Vínculo é tudo']]),
 post('q5','estrela','horseW','Sítio em Atibaia, SP',210,2740,'Galope livre depois do banho. Ela sabe que está bonita.',[{p:'escova',x:42,y:76}],[['fernanda','Minha princesa'],['lucas','Que animal lindo']]),
 post('q6','pudim','pig','Uberlândia, MG',280,5120,'O Pudim descobriu como abrir a geladeira. Agora tem trava.',[],[['bia','Gênio'],['vitor','Contrata ele']]),
 post('q7','pixel','catGrey','Vila Mariana, SP',340,4380,'Ele deitou no teclado. Perdi a partida. Valeu, Pixel.',[{p:'varinha',x:70,y:80}],[['larissa','O Chico faz igual'],['clara','Gato e teclado, amor eterno']]),
 post('q8','perola','pitPup','Icaraí, Niterói',400,3360,'Chegou com 2 meses, com medo de tudo. Hoje escolheu a caminha mais cara. Adote.',[{p:'caminha',x:50,y:82}],[['clara','Adotar muda vidas'],['caio','Que evolução!'],['gustavo','Me inspirou a pensar em adoção']]),
 post('q9','dourado','goldfish','Gonzaga, Santos',480,880,'Água trocada, parâmetros ok. O Dourado faz a dancinha da ração.',[{p:'filtro',x:72,y:78}],[['camila','Ciclagem certinha faz diferença']]),
 post('q10','fifi','shihtzu','Meireles, Fortaleza',560,2190,'Laço vermelho para a semana do aniversário dela.',[{p:'laco',x:44,y:22}],[['julia','Sete anos!'],['bruno','Parabéns, Fifi']]),
 post('q11','tiao','tortoise','Umarizal, Belém',650,1950,'31 anos de Tião. Veio do meu avô, com documentação, e vai ficar para os meus filhos.',[],[['pedro','Que longevidade!'],['eduardo','Jabutis vivem muito com o manejo certo']]),
 post('q12','pistache','frog','Joinville, SC',740,1420,'Acordou às 19h e já foi conferir o terrário inteiro.',[],[['camila','Terrário lindo'],['pedro','Que cor!']]),
 post('q13','sunny','goldenGrass','Ribeirão Preto, SP',820,2310,'A Sunny aceitou o irmão novo. Do jeito dela, mas aceitou.',[],[['marina','Goldens são uns doces']]),
 post('q14','bolota','goldenPup4','Ribeirão Preto, SP',860,3040,'Primeira semana em casa. Dois chinelos a menos, muito amor a mais.',[{p:'bolinha',x:58,y:84}],[['isabela','Socorro, meus chinelos'],['tiago','Fase linda']]),
 post('q15','chico','catOrange2','Londrina, PR',950,1760,'Pose de estátua grega. Durou quatro segundos.'),
 post('q16','manga','conure','Juiz de Fora, MG',1040,1580,'Manga avisando que a novela vai começar.',[],[['leticia','Bicho esperto']]),
 post('q17','faisca','aussie','Curitiba, PR',1200,1370,'Educativo: aves e répteis escondem sinais de doença. Mudou apetite ou comportamento? Anote no diário e procure um veterinário de exóticos.',[],[['pedro','Fundamental'],['sofia','Salvando']],{edu:true}),
 post('q18','coral','clown','Santos, SP',1400,1650,'O Coral saiu da anêmona por três segundos para posar.'),
 post('q19','rex','iguana','Campinas, SP',1700,1490,'Banho de sol supervisionado. Iguana precisa de UVB todo dia.',[{p:'uvb',x:66,y:24}],[['marcos','O Tião também ama sol']]),
 post('q20','trovao','horse','Atibaia, SP',2000,1220,'Nome de bravo, coração de pônei.'),
 post('q21','byte','tabby','São Paulo, SP',2400,2060,'Cara de quem acabou de derrubar um copo. Porque derrubou.',[{p:'varinha',x:30,y:82}],[['vitor','Culpado']]),
 post('q22','dengo','pupBlue','Praia do Canto, Vitória',2800,990,'Estagiário do mês, de novo.',[{p:'coleira',x:50,y:66}],[['tiago','Promovido']]),
 post('q23','nuvem','catBlanket','Londrina, PR',3300,1410,'Achei a Nuvem. Ela não queria ser achada.'),
 post('q24','apolo','gsd','Brasília, DF',3900,2580,'Retrato oficial de seis anos.',[],[['renata','Que olhar']])
);
POSTS.sort((a,b)=>a.ago-b.ago);
STORIES.splice(0,0,'kiwi','pudim','banana','estrela','pixel','perola','apolo');
COMMUNITIES.push(
 {id:'c7',name:'Canto & Penas',members:'7,3 mil',img:P.canary,sp:'bird'},
 {id:'c8',name:'Répteis Legalizados BR',members:'5,6 mil',img:P.iguana,sp:'reptile'},
 {id:'c9',name:'Aquarismo Consciente',members:'11,2 mil',img:P.clownAnem,sp:'fish'},
 {id:'c10',name:'Cavalos & Sítios',members:'4,9 mil',img:P.horseW,sp:'farm'},
 {id:'c11',name:'Quero adotar: dúvidas',members:'15 mil',img:P.pitPup,sp:'dog'}
);
EVENTS.push({id:'e4',title:'Encontro de Aquaristas',when:'Dom, 14 dez · 14h',where:'Santos, SP (região aproximada)',img:P.clownAnem,going:27,sp:'fish',size:'Sem animais no local'});
VET_REQUESTS.push(
 {id:'v4',from:'pedro',pet:'rex',topic:'Exóticos',title:'Iguana comendo menos após troca de lâmpada',area:'Campinas, SP',ago:'3 h'},
 {id:'v5',from:'leticia',pet:'kiwi',topic:'Exóticos',title:'Agapornis arrancando penas do peito',area:'Salvador, BA',ago:'8 h'}
);

/* Pet perdido: coordenadas simuladas (área aproximada, nunca o endereço) */
Object.assign(LOST,{owner:'tiago',center:[-23.5713,-46.7227],radius:2000,
 sightings:[{lat:-23.5668,lng:-46.7301,ago:'há 3 h',by:'larissa',text:'Vi uma cachorrinha caramelo perto da praça.'},
  {lat:-23.5752,lng:-46.7149,ago:'há 1 h',by:'gustavo',text:'Passou correndo na calçada, coleira azul.'},
  {lat:-23.5731,lng:-46.7202,ago:'há 20 min',by:'renata',text:'Estava escondida embaixo de um carro.'}]});
