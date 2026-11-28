'use strict';
/* Fotos escolhidas pelo dono do projeto (Unsplash, reduzidas para web em img/u/).
   Pets domésticos viram posts; animais silvestres ficam só na galeria Natureza, com aviso. */
const LI=n=>`img/u/u${String(n).padStart(2,'0')}.jpg`;

/* Pets novos */
[
 ['duque','lia','Duque','cat','Scottish fold','3 anos','Macho',31,'Óculos amarelos são a marca registrada.',['Estiloso','Calmo'],5230],
 ['princesa','bruna','Princesa','cat','Ragdoll','4 anos','Fêmea',13,'Fantasia nova em toda data comemorativa.',['Paciente','Fotogênica'],6110],
 ['bolacha','mari','Bolacha','rodent','Hamster-sírio','1 ano','Fêmea',20,'Enche as bochechas e finge que não foi ela.',['Noturna','Gulosa'],2950],
 ['koi','beto','Laranjinha','fish','Carpa koi (lago)','6 anos','Não informado',26,'Mora no lago do sítio e vem quando ouve passos.',['Sociável'],1480],
 ['iris','pedro','Íris','reptile','Camaleão-pantera','3 anos','Fêmea',30,'Muda de cor quando vê o grilo. Origem legalizada, com nota.',['Colorida','Observadora'],3640],
 ['jade','sofia','Jade','reptile','Camaleão-do-iêmen','2 anos','Macho',37,'Anda devagar e julga rápido. Terrário com UVB.',['Tranquilo'],2210],
 ['esmeralda','pedro','Esmeralda','snake','Píton-verde (Morelia viridis)','5 anos','Fêmea',7,'Dorme enrolada no galho do jeitinho clássico. Origem legalizada.',['Arborícola','Calma'],4020],
 ['pulguinha','renan','Pulguinha','spider','Aranha-saltadora','1 ano','Fêmea',10,'Do tamanho de uma unha e com olhar de gente. Inofensiva para humanos.',['Curiosa'],1970]
].forEach(([id,owner,name,species,breed,age,sex,n,bio,traits,followers])=>{PETS[id]={id,owner,name,species,breed,age,sex,photo:LI(n),bio,traits,vis:'public',followers};USERS[owner].pets.push(id);});

/* Posts com as fotos locais */
const lp=(id,pet,n,place,ago,likes,caption,extra)=>Object.assign({id,pet,img:LI(n),place,ago,likes,caption,tags:[],comments:[],vis:'public'},extra||{});
const FUN={funny:true};
POSTS.push(
 lp('l1','pixel',11,'Vila Mariana, SP',8,11240,'Pixel de óculos espelhados. Ele sabe que é o mais bonito da live.',FUN),
 lp('l2','duque',31,'Moinhos de Vento, Porto Alegre',28,9870,'O Duque encarando o verão com estilo.',FUN),
 lp('l3','princesa',13,'Rio Vermelho, Salvador',46,8340,'Ano-novo lunar: a Princesa aprovou a coroa. Por cinco segundos.',FUN),
 lp('l4','nina',15,'Santa Teresa, Rio',85,7120,'Sorriso de quem ouviu o barulho do sachê.',FUN),
 lp('l5','sushi',24,'Campinas, SP',130,6480,'Sushi depois do sachê de atum. Sem arrependimentos.',FUN),
 lp('l6','ninhada',25,'Recife, PE',160,9950,'O rugido mais assustador do lar temporário.',FUN),
 lp('l7','nuvem',21,'Londrina, PR',200,5320,'Procura-se a Nuvem. Última vez vista: debaixo do edredom.',FUN),
 lp('l8','tangerina',29,'Santa Teresa, Rio',260,4610,'Sol da manhã, cobertor e zero compromissos.'),
 lp('l9','chico',38,'Londrina, PR',320,5890,'Chico treinando para o salto no muro. Ainda não saiu do chão.',FUN),
 lp('l10','byte',32,'São Paulo, SP',380,12730,'O Byte quando ouve o aspirador. (Montagem, ninguém subiu de balão!)',FUN),
 lp('l11','bolacha',20,'Ponta Negra, Natal',440,3880,'Salada do dia aprovada. Bochechas cheias.'),
 lp('l12','bolacha',41,'Natal, RN',500,8460,'Treino de academia: barra fixa. Ela aguentou dois segundos.',FUN),
 lp('l13','bolacha',40,'Natal, RN',1300,3120,'Cara de sono depois de correr a noite inteira na rodinha.'),
 lp('l14','rubi',23,'Goiânia, GO',560,4210,'Nadadeiras abertas: o Rubi está se exibindo para o espelho de novo.'),
 lp('l15','koi',26,'Caxias do Sul, RS',620,2380,'O Laranjinha no lago do sítio.'),
 lp('l16','dourado',42,'Gonzaga, Santos',680,2960,'Retrato oficial do Dourado. Nadadeira de véu impecável.'),
 lp('l17','dourado',33,'Santos, SP',1700,2140,'Dourado e o novo amigo de aquário, depois da quarentena certinha.'),
 lp('l18','kiwi',27,'Rio Vermelho, Salvador',740,4430,'Kiwi no poleiro novo, pronto para falar "bom dia" para o bairro.'),
 lp('l19','kiwi',2,'Salvador, BA',800,9120,'Ele prefere ficar de cabeça para baixo. Ninguém sabe por quê.',FUN),
 lp('l20','iris',30,'Campinas, SP',860,5870,'A Íris quando vê um grilo: arco-íris instantâneo.'),
 lp('l21','jade',37,'Joinville, SC',920,3640,'Jade escalando como quem tem todo o tempo do mundo.',FUN),
 lp('l22','esmeralda',7,'Campinas, SP',980,4980,'Esmeralda enrolada no galho do jeitinho clássico. Origem legalizada e terrário seguro.'),
 lp('l23','bolacha',12,'Natal, RN',2600,2790,'A Bolacha escalando o sofá às 3h da manhã.'),
 lp('l24','pulguinha',10,'Savassi, BH',1040,3310,'Pulguinha, a aranha-saltadora. Olhos enormes, tamanho de uma unha. (Escondida por padrão para quem ocultou aracnídeos.)')
);
POSTS.sort((a,b)=>a.ago-b.ago);
STORIES.splice(2,0,'duque','princesa','bolacha','iris');
COMMUNITIES.push({id:'c14',name:'Exóticos com origem legal',members:'6,2 mil',img:LI(30),sp:'reptile'});

/* Galeria Natureza: silvestres para admirar, nunca para ter em casa */
const NATURE=[
 [3,'other','Macacos se olhando no espelho','Quem é esse bonitão aí?'],[16,'other','Filhote de macaco surpreso','A cara de quem viu o boleto.'],
 [34,'other','Macaco acenando','Tchau, até amanhã!'],[36,'other','Macaco-prego gritando','Quando acaba a banana.'],
 [18,'other','Filhote de macaco comendo','Lanchinho da tarde.'],[19,'other','Macaco de pelagem escura','Pose de capa de revista.'],[28,'other','Macaco pensativo no galho','Segunda-feira, 8h.'],
 [0,'bird','Coruja-buraqueira','Olhos de quem viu tudo.'],[39,'bird','Mocho-galego','Pequeno e bravo.'],[22,'bird','Coruja-das-neves','Elegância polar.'],
 [5,'bird','Coruja ao entardecer','Plantão noturno.'],[17,'bird','Olho de coruja','Te observando.'],[14,'bird','Pisco-de-peito-ruivo','Bom dia em forma de pássaro.'],
 [1,'snake','Víbora verde','Linda, peçonhenta e selvagem.'],[35,'snake','Cascavel (ilustração)','Respeito à distância.'],[4,'snake','Serpente no cascalho','Tomando sol na trilha.'],
 [8,'snake','Pele de píton','Padrões da natureza.'],[9,'spider','Aranha na teia','Arquiteta do jardim.'],[6,'fish','Peixe-escorpião vermelho','Mar profundo.']
].map(([n,sp,t,c])=>({img:LI(n),sp,title:t,cap:c}));
