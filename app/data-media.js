'use strict';
/* Mais pessoas, veterinários fictícios, posts engraçados e vídeos.
   Fotos: Unsplash (conferidas uma a uma). Vídeos: Mixkit Free License (mixkit.co). Pessoas e CRMVs fictícios. */
const MX=n=>`https://assets.mixkit.co/videos/${n}/${n}-720.mp4`;
Object.assign(P,{
 coupleDog:'1601758124510-52d02ddb7cbd',catShoulder:'1601758174114-e711c0cbaa69',friendsDog:'1601758003122-53c40e686a19',sofaPets:'1601758063541-d2f50b4aafb2',
 hugPark:'1553322378-eb94e5966b0c',milkyDog:'1601758174493-45d0a4d3e407',budgieHand:'1522858547137-f1dcec554f55',chinCat:'1513360371669-4adf3dd7dff8',
 boxCat:'1615678815958-5910c6811c25',pomTowel:'1611173622933-91942d394b04',merleTreat:'1632236542159-809925d85fc0',pitsBed:'1601758064224-c3c5ec910095',
 vetChihuahua:'1654895716780-b4664497420d',vetTeam:'1644675443401-ea4c14bad0e6',vetCat:'1628009368231-7bb7cfcb0def',
 pugCone:'1599443015574-be5fe8a05783',pugBeanie:'1575425186775-b8de9a427e67',pugGrumpy:'1517423568366-8b83523034fd',dogsWall:'1529472119196-cb724127a98e',
 catCactus:'1601758065893-25c11bfa69b5',catSmile:'1543852786-1cf6624b9987',catYawn:'1574144611937-0df059b5ef3e',chowShades:'1505628346881-b72b27e84530',
 frenchiePine:'1583512603806-077998240c7a',frenchieChain:'1598133894008-61f7fdb8cc3a',pajamaDog:'1583511655826-05700d52f4d9',upsideDog:'1615751072497-5f5169febe17',
 howlDogs:'1558929996-da64ba858215',catPeek:'1618826411640-d6df44dd3f7a',catShock:'1561948955-570b270e7c36',catBorder:'1623387641168-d9803ddd3f35',
 cockerCar:'1559190394-df5a28aab5c5',aussiePups:'1525253086316-d0c936c814f8',yorkPup:'1546527868-ccb7ee7dfa6a',corgiEars:'1537151608828-ea2b11777ee8',
 afghan:'1588269845464-8993565cac3a',twoDogsWalk:'1560743641-3914f2c45636',corgiUp:'1519098901909-b1553a1190af',jackFlowers:'1593134257782-e89567b7718a',
 goldenLick:'1592769606534-fe78d27bf450',schnauzer:'1625316708582-7c38734be31d',aussieRun:'1530126483408-aa533e55bdb2',husky:'1605568427561-40dd23c2acea',
 goldenRow:'1546238232-20216dec9f72',frenchieStreet:'1583337426008-2fef51aa841d',saluki:'1601758177266-bc599de87707',kittenBasket:'1517331156700-3c241d2b4d83',
 kittenPile:'1570824104453-508955ab713e',catHammock:'1517451330947-7809dead78d5',kittenBed:'1533743983669-94fa5c4338ec',kittenUp:'1597626133663-53df9633b799',
 kittenSofa:'1591871937573-74dbba515c4c',catNap:'1519052537078-e6302a4968d4',hamsterW:'1584553421349-3557471bed79',guineaTrio:'1612267168669-679c961c5b31',
 lopGrass:'1452857297128-d9c29adba80b',bunnyGarden:'1591561582301-7ce6588cc286',frogMoss:'1611676279444-5577698aa13c',bettas:'1578507065211-1c4e99a5fd24',
 aquarium:'1520301255226-bf5f144451c1',goat:'1524024973431-2ad916746881',goatKid:'1533318087102-b3ad366ed041',duck:'1555852095-64e7428df0fa'
});
Object.assign(F,{
 carla:'1573497019940-1c28c88b4f3e',thiago:'1607990281513-2c110a25bd8c',kenji:'1542909168-82c3e7fdca5c',mari:'1531746020798-e6953c6e8e04',
 marcelo:'1557862921-37829c790f19',renan:'1519345182560-3f2917c472ef',jordana:'1487412720507-e7ab37603c6f',beto:'1564564321837-a57b7070ac4f',
 livia:'1499952127939-9bbf5af6c51c',otavio:'1492562080023-ab3db95bfbce',paula:'1520813792240-56fc4a3765a7',bruna:'1548142813-c348350df52b',
 andre:'1566492031773-4f4e44671857',helo:'1509967419530-da38b4704bc6',davi:'1595152772835-219674b2a8a6',samuel:'1544923246-77307dd654cb',
 lia:'1525134479668-1bee5c7c6845',nanda:'1529626455594-4ff0802cfb7e',henrique:'1612531386530-97286d97c2d2',beatriz:'1628009368231-7bb7cfcb0def'
});

/* Pessoas */
[
 ['thiago','Thiago Rocha','thiago.e.fumaca','Trilha, café e um gato que prefere meu ombro ao chão.','Petrópolis, RJ','catShoulder',['fumaca']],
 ['kenji','Kenji Sato','kenji.azulao','O Azulão assobia o hino do time. O Bisteca uiva junto.','São Paulo, SP','budgieHand',['azulao','bisteca']],
 ['mari','Mariana Couto','mari.e.o.trio','Três porquinhos-da-índia e uma geladeira cheia de folhas.','Natal, RN','guineaTrio',['coxinha']],
 ['jordana','Jordana Klein','jordana.e.lobo','Husky que canta e uma vizinha que já desistiu de reclamar.','Curitiba, PR','husky',['lobo']],
 ['beto','Beto Andrade','beto.no.sitio','Sítio pequeno, cabra grande. A Mimosa manda aqui.','Caxias do Sul, RS','goat',['mimosa']],
 ['renan','Renan Duarte','renan.e.panda','Chow-chow mais estiloso que eu. Não é difícil.','Belo Horizonte, MG','chowShades',['panda']],
 ['livia','Lívia Prado','livia.e.bolinha','Pug, gorros e muita paciência.','Campinas, SP','pugBeanie',['bolinha']],
 ['otavio','Otávio Lins','otavio.e.sardinha','Corrida na praia com uma pastora-australiana que nunca cansa.','Maceió, AL','aussieRun',['sardinha']],
 ['bruna','Bruna Leite','bruna.e.abacaxi','O Abacaxi tem mais fantasia que o carnaval.','Salvador, BA','frenchiePine',['abacaxi']],
 ['davi','Davi Nunes','davi.e.quack','Sim, pato é pet. O Quack atende pelo nome.','Florianópolis, SC','duck',['quack']],
 ['helo','Heloísa Ramos','helo.aquario','Bettas, plantas e paciência. Um aquário por pet, sempre.','Goiânia, GO','bettas',['rubi']],
 ['samuel','Samuel Costa','samuel.lar.temporario','Lar temporário de gatinhos. Já foram 41 adoções.','Recife, PE','kittenBasket',['ninhada']],
 ['lia','Lia Fernandes','lia.e.mingau','Mingau dorme 18 horas e mesmo assim boceja.','Porto Alegre, RS','catYawn',['mingau']],
 ['nanda','Fernanda Lopes','nanda.e.caramelo','Coelho mini lop, jardim e muito feno.','Vitória, ES','lopGrass',['caramelo']]
].forEach(([id,name,handle,bio,city,cover,pets])=>{USERS[id]={id,name,handle,photo:F[id],bio,city,cover:P[cover],pets};});

/* Veterinários fictícios (o selo de verificação nunca é vendido) */
[
 ['paula','Dra. Paula Reis','dra.paula.vet','Clínica geral de cães e gatos. Prevenção é o melhor remédio.','São Paulo, SP','vetChihuahua',['Clínica geral','Vacinação'],'Seg a sex, 9h às 18h · presencial'],
 ['henrique','Dr. Henrique Sá','dr.henrique.cardio','Cardiologia veterinária. Conteúdo educativo; exames só presenciais.','Rio de Janeiro, RJ','vetTeam',['Cardiologia'],'Ter e qui · presencial com agendamento'],
 ['beatriz','Dra. Beatriz Mello','dra.beatriz.felinos','Medicina felina. Consultório pensado para gatos ficarem calmos.','Belo Horizonte, MG','vetCat',['Felinos','Comportamento'],'Seg a sáb · presencial'],
 ['carla','Dra. Carla Antunes','dra.carla.comportamento','Comportamento animal e bem-estar. Ansiedade de separação é comum e tem cuidado.','Porto Alegre, RS','catBorder',['Comportamento'],'Atendimento presencial e domiciliar'],
 ['marcelo','Dr. Marcelo Tavares','dr.marcelo.olhos','Oftalmologia veterinária. Olho vermelho, lacrimejando ou opaco merece avaliação.','Curitiba, PR','goldenLick',['Oftalmologia'],'Seg, qua e sex · presencial'],
 ['andre','Dr. André Moura','dr.andre.vet','Clínica e cirurgia de pequenos animais. Também atendo roedores e coelhos.','Salvador, BA','bunnyGarden',['Clínica geral','Roedores e coelhos'],'Seg a sex · presencial']
].forEach(([id,name,handle,bio,city,cover,areas,hours])=>{USERS[id]={id,name,handle,photo:F[id],bio,city,cover:P[cover],pets:[],vet:{crmv:`CRMV-${city.slice(-2)} 00000 (fictício)`,area:areas[0],areas,hours}};});
USERS.helena.vet.areas=['Dermatologia'];USERS.helena.vet.hours='Seg a sex · presencial em Campinas';
USERS.eduardo.vet.areas=['Animais exóticos','Répteis e aves'];USERS.eduardo.vet.hours='Seg a sáb · presencial';

/* Pets */
const mpet=(id,owner,name,species,breed,age,sex,photo,bio,traits,followers)=>({id,owner,name,species,breed,age,sex,photo:P[photo],bio,traits,vis:'public',followers});
[
 mpet('fumaca','thiago','Fumaça','cat','SRD','4 anos','Macho','catShoulder','Prefere ombro a almofada.',['Aventureiro','Calmo'],2140),
 mpet('azulao','kenji','Azulão','bird','Periquito-australiano','2 anos','Macho','budgieHand','Assobia e pousa na mão para ganhar painço.',['Assobiador','Curioso'],1630),
 mpet('coxinha','mari','Coxinha & cia.','rodent','Porquinhos-da-índia (trio)','1 ano','Não informado','guineaTrio','Coxinha, Kibe e Esfirra. Sempre juntos.',['Falantes','Gulosos'],2780),
 mpet('lobo','jordana','Lobo','dog','Husky siberiano','4 anos','Macho','husky','Canta ao ouvir a sirene. E a novela.',['Vocal','Muita energia'],5320),
 mpet('mimosa','beto','Mimosa','farm','Cabra (SRD)','3 anos','Fêmea','goat','Come tudo, inclusive a planta do vizinho.',['Curiosa','Teimosa'],3410),
 mpet('panda','renan','Panda','dog','Chow-chow','5 anos','Macho','chowShades','Estilo próprio desde filhote.',['Independente','Fotogênico'],6890),
 mpet('bolinha','livia','Bolinha','dog','Pug','6 anos','Fêmea','pugBeanie','Coleção de gorros maior que a da tutora.',['Dramática','Carinhosa'],7450),
 mpet('sardinha','otavio','Sardinha','dog','Pastora-australiana','3 anos','Fêmea','aussieRun','Corre, nada, pastoreia gaivotas.',['Atlética','Inteligente'],3980),
 mpet('abacaxi','bruna','Abacaxi','dog','Bulldog francês','2 anos','Macho','frenchiePine','Fantasia nova a cada feriado.',['Sociável','Preguiçoso'],8120),
 mpet('quack','davi','Quack','farm','Pato-doméstico','2 anos','Macho','duck','Segue o Davi pela casa e grasna para o interfone.',['Seguidor','Barulhento'],4560),
 mpet('rubi','helo','Rubi','fish','Betta splendens','1 ano','Macho','bettas','Faz ninho de bolhas quando está feliz.',['Territorial'],1210),
 mpet('ninhada','samuel','Ninhada da vez','cat','SRD (lar temporário)','2 meses','Não informado','kittenBasket','Gatinhos esperando adoção responsável. Entrevista e termo, sem venda.',['Filhotes','Para adoção'],4970),
 mpet('mingau','lia','Mingau','cat','SRD tigrado','7 anos','Macho','catYawn','Especialista em bocejos.',['Dorminhoco'],2360),
 mpet('bisteca','kenji','Bisteca','dog','Cocker spaniel inglês','5 anos','Macho','cockerCar','Viaja de cinto de segurança e orelhas ao vento.',['Companheiro','Guloso'],2470),
 mpet('caramelo','nanda','Caramelo','rabbit','Mini lop','2 anos','Macho','lopGrass','Binky no jardim todo fim de tarde.',['Dócil','Curioso'],1890)
].forEach(p=>PETS[p.id]=p);

/* Posts com fotos novas (alguns engraçados) */
const mp=(id,pet,img,place,ago,likes,caption,tags,extra)=>Object.assign({id,pet,img:P[img],place,ago,likes,caption,tags:tags||[],comments:[],vis:'public'},extra||{});
const F_=x=>({funny:true,...x});
POSTS.push(
 mp('m1','bolinha','pugCone','Cambuí, Campinas',18,6120,'Pós-castração: cone, drama e zero arrependimento. Já está ótima!',[],F_()),
 mp('m2','bolinha','pugGrumpy','Campinas, SP',900,5480,'Ela odeia o gorro. Eu amo. Empate técnico.',[],F_()),
 mp('m3','panda','chowShades','Savassi, BH',55,7890,'Verão chegou e ele já sabe o que fazer.',[],F_()),
 mp('m4','abacaxi','frenchiePine','Rio Vermelho, Salvador',75,9230,'Fantasia de abacaxi para combinar com o nome. Ele não pediu, mas aceitou.',[{p:'moletom',x:50,y:58}],F_()),
 mp('m5','abacaxi','frenchieChain','Salvador, BA',1600,6010,'Look de rapper. Só falta o disco.',[],F_()),
 mp('m6','fumaca','catShoulder','Serra dos Órgãos, Petrópolis',140,4380,'Trilha de 6 km. Ele andou 200 metros. O resto foi no meu ombro.',[],F_()),
 mp('m7','azulao','budgieHand','Vila Mariana, SP',190,2710,'Treino de mão: ele vem quando ouve o barulho do painço.',[{p:'sementes',x:40,y:84}]),
 mp('m8','coxinha','guineaTrio','Ponta Negra, Natal',230,3880,'Coxinha, Kibe e Esfirra na reunião diária sobre a hora da salada.',[{p:'feno',x:50,y:84}],F_()),
 mp('m9','lobo','husky','Parque Barigui, Curitiba',300,6640,'Sorriso de quem acabou de uivar para a sirene dos bombeiros.',[{p:'peitoral',x:50,y:78}]),
 mp('m10','mimosa','goat','Caxias do Sul, RS',360,4120,'Mimosa inspecionando a horta. A alface não sobreviveu.',[],F_()),
 mp('m11','mimosa','goatKid','Caxias do Sul, RS',2900,5230,'Lembrança: a Mimosa filhote de blusinha. Pode chorar.',[]),
 mp('m12','sardinha','aussieRun','Pajuçara, Maceió',420,4470,'Ela corre na areia como se tivesse mola.',[{p:'bolinha',x:60,y:80}]),
 mp('m13','quack','duck','Lagoa da Conceição, Floripa',480,5910,'O Quack descobriu o deck. Agora quer passear todo dia.',[],F_()),
 mp('m14','rubi','bettas','Goiânia, GO',540,1680,'Ninho de bolhas novo: sinal de betta feliz. Um betta por aquário, sempre.',[{p:'filtro',x:70,y:80}]),
 mp('m15','ninhada','kittenBasket','Boa Vista, Recife',600,7240,'Quatro irmãos procurando lar. Adoção com entrevista e termo, nunca venda.',[]),
 mp('m16','ninhada','kittenPile','Recife, PE',2100,6890,'Pilha de gatinhos é a melhor terapia que existe.',[],F_()),
 mp('m17','mingau','catYawn','Moinhos de Vento, Porto Alegre',660,3370,'Acordou, bocejou, voltou a dormir. Rotina de atleta.',[],F_()),
 mp('m18','caramelo','lopGrass','Praia do Canto, Vitória',720,2240,'Tarde de jardim com o Caramelo.',[{p:'feno',x:40,y:84}]),
 mp('m19','pixel','catShock','Vila Mariana, SP',780,6430,'A cara dele quando eu abri a lata de atum sem dar pra ele.',[],F_()),
 mp('m20','byte','catPeek','São Paulo, SP',840,4810,'Byte vigiando para ver se o copo ainda está na mesa.',[],F_()),
 mp('m21','chico','catSmile','Londrina, PR',960,5120,'Bandana nova e sorriso de propaganda.',[],F_()),
 mp('m22','brisa','howlDogs','Parque Vaca Brava, Goiânia',1020,3910,'Brisa e o amigo cantando para o céu. Afinação: duvidosa.',[],F_()),
 mp('m23','dengo','upsideDog','Vitória, ES',1080,5560,'Ele dorme assim. Toda noite. Não sei explicar.',[],F_()),
 mp('m24','fifi','pajamaDog','Fortaleza, CE',1140,4270,'Pijama de bananas para a noite de cinema.',[{p:'caminha',x:50,y:85}],F_()),
 mp('m25','bisteca','cockerCar','Estrada para Campos do Jordão',1260,3020,'Viagem: cabeça para fora, orelhas ao vento (com cinto de segurança para pets!).',[]),
 mp('m27','zeca','catBorder','Florianópolis, SC',1380,4890,'Lembrança: Zeca filhote e o gato da vizinha. Amizade improvável.',[]),
 mp('m28','sunny','goldenRow','Ribeirão Preto, SP',1500,8970,'Lembrança da ninhada da Sunny, antes de cada um ir para sua família.',[]),
 mp('m29','apolo','milkyDog','Chapada dos Veadeiros, GO',1700,6120,'Acampamento com o Apolo sob a Via Láctea.',[]),
 mp('m30','luna','chinCat','Pinheiros, SP',1800,1890,'Carinho no queixo: o botão de desligar da Luna.',[],{mine:true}),
 mp('m31','nuvem','boxCat','Londrina, PR',1900,4120,'Comprei uma caminha de R$ 159. Ela escolheu a caixa.',[{p:'caminha',x:30,y:80}],F_()),
 mp('m32','biscoito','frenchieStreet','Porto Alegre, RS',2000,3330,'Passeio de moletom listrado. Desfile oficial.',[{p:'moletom',x:52,y:50}]),
 mp('m33','duquesa','corgiEars','Jardins, SP',2200,6610,'Throwback: as orelhas chegaram antes do resto.',[],F_()),
 mp('m34','perola','merleTreat','Icaraí, Niterói',2300,3890,'Treino de "espera" com petisco. A Pérola aprendeu em 3 dias.',[]),
 mp('m35','fifi','pomTowel','Fortaleza, CE',2500,2780,'Dia de banho da prima Lulu. Turbante obrigatório.',[{p:'shampoo',x:60,y:70}],F_()),
 mp('m36','sushi','vetCat','Campinas, SP',2600,1980,'Educativo: gato também precisa de check-up anual, mesmo sem sair de casa.',[],{edu:true})
);

/* Vídeos engraçados (Mixkit Free License) */
const mv=(id,pet,n,thumb,place,ago,likes,caption,extra)=>Object.assign({id,pet,video:MX(n),img:P[thumb],place,ago,likes,caption,tags:[],comments:[],vis:'public',funny:true},extra||{});
const VIDEO_POSTS=[
 mv('v1','zeca',1494,'collie','Lagoa da Conceição, Floripa',12,8420,'Missão: resgatar a bolinha. Missão cumprida, encharcado.'),
 mv('v2','byte',6999,'tabby','São Paulo, SP',40,6930,'O Byte contra a bolinha. Placar: bolinha 3, Byte 0.'),
 mv('v3','perola',50672,'pitPup','Icaraí, Niterói',65,7740,'Pegou o ursinho no ar! Goleira da seleção.'),
 mv('v4','perola',50676,'pitPup','Niterói, RJ',1250,5210,'Briga séria com o ursinho. O ursinho perdeu.'),
 mv('v5','zeca',50688,'collie','Florianópolis, SC',210,6150,'Quando alguém diz a palavra “bolinha” perto dele.'),
 mv('v6','duquesa',45868,'corgi','Ibirapuera, SP',150,9010,'Patinhas curtas, velocidade máxima.'),
 mv('v7','duquesa',45873,'corgiPup','Jardins, SP',2400,5880,'Cabo de guerra com a Duquesa filhote. Ela sempre ganha.'),
 mv('v8','pixel',49058,'catGrey','Vila Mariana, SP',95,10230,'Óculos escuros, atitude e zero paciência para fotos.'),
 mv('v9','neve',25225,'samoyed','Gramado, RS',330,7120,'Neve na neve. Câmera lenta porque ela merece.'),
 mv('v10','toffee',25187,'rabbitLop','Vila Madalena, SP',450,4320,'Binkies em sequência: coelho feliz é assim.'),
 mv('v11','manga',6866,'conure','Juiz de Fora, MG',520,3870,'Hora do lanche: a Manga e a cana.'),
 mv('v12','ninhada',14184,'kittenBasket','Recife, PE',580,8340,'Recreio da ninhada no jardim. Todos para adoção responsável.'),
 mv('v13','nina',1779,'catStairs','Santa Teresa, Rio',700,4980,'Varinha de penas: a Nina vira outra gata.'),
 mv('v14','algodao',45522,'rabbitW','Vila Madalena, SP',900,3650,'Colo, carinho e orelhas relaxadas.',{funny:false}),
 mv('v15','faisca',48987,'aussie','Curitiba, PR',1500,2890,'Educativo: filhote precisa do esquema completo de vacinas antes de passear na rua. Siga o calendário do seu veterinário.',{funny:false,edu:true})
];
POSTS.push(...VIDEO_POSTS);
POSTS.sort((a,b)=>a.ago-b.ago);
STORIES.push('panda','bolinha','abacaxi','quack','mimosa','lobo','fumaca','ninhada');
COMMUNITIES.push({id:'c12',name:'Lar temporário e adoção',members:'21,4 mil',img:P.kittenBasket,sp:'cat'},{id:'c13',name:'Pets fantasiados',members:'8,9 mil',img:P.frenchiePine,sp:'dog'});
VET_REQUESTS.push({id:'v6',from:'jordana',pet:'lobo',topic:'Comportamento',title:'Husky uiva muito quando fica sozinho',area:'Curitiba, PR',ago:'6 h'},
 {id:'v7',from:'livia',pet:'bolinha',topic:'Clínica geral',title:'Pug roncando mais alto nas últimas semanas',area:'Campinas, SP',ago:'1 dia'});
