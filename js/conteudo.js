// Para adicionar: copie uma linha no fim da lista e mantenha a ordem dos campos.
// [assunto, título, explicação, contexto, palavras-chave, como usar, barra]
const CURIOSIDADES=[
['Mitologia grega','O fio de Ariadne','Teseu entrou no labirinto, venceu o Minotauro e achou a saída seguindo um fio dado por Ariadne.','Mito ligado à ilha de Creta.','labirinto, saída, estratégia','O fio é o plano. Sugira que o rival entrou na batalha sem um.','Tu entrou no labirinto querendo ser o tal / sem fio pra voltar, virou janta no final'],
['História da Bahia','2 de Julho','Em 2 de julho de 1823, tropas portuguesas deixaram Salvador, consolidando a independência na Bahia.','Veio quase um ano depois do 7 de setembro de 1822.','independência, luta, resistência','Use como imagem de vitória conquistada na insistência.','Teu grito é só ensaio, o meu é 2 de Julho / liberdade eu conquisto, não espero no embrulho'],
['Ciência','Luz do passado','A luz do Sol leva cerca de 8 minutos para chegar à Terra: vemos o Sol como ele era há pouco.','A luz viaja a cerca de 300 mil km por segundo.','luz, tempo, atraso','Ataque quem vive de um brilho antigo.','Teu brilho é atrasado, igual a luz do Sol / o que o povo tá vendo já passou do teu farol'],
['Filosofia','A caverna de Platão','Prisioneiros que só veem sombras na parede acham que elas são a realidade.','Está no livro A República.','sombra, ilusão, verdade','Diga que o rival confunde aparência com talento.','Tu olha pra sombra e jura que é gigante / saí da caverna, vi teu tamanho num instante'],
['Psicologia','Efeito Dunning-Kruger','Estudo de 1999 observou que quem ia pior em certas tarefas tendia a superestimar o próprio desempenho.','O tamanho e a causa do efeito ainda são debatidos.','confiança, ego, autoavaliação','Contraponha certeza e habilidade.','Quanto menos tu sabe, mais alto tu se acha / teu ego é arranha-céu, tua rima é casa baixa'],
['Literatura','Castro Alves','O baiano Castro Alves, autor de O Navio Negreiro, ficou conhecido como o Poeta dos Escravos.','Nasceu em 1847 e morreu em 1871, aos 24 anos.','poesia, abolição, voz','Fale de usar a palavra para algo maior que o ego.','Castro fez do verso um grito contra a corrente / tu só faz barulho, eu faço verso pra gente'],
['Geografia','Rio Amazonas','O Amazonas é o rio com o maior volume de água do mundo.','O título de mais extenso é disputado com o Nilo.','volume, força, fluxo','Compare flow com vazão.','Meu flow é Amazonas, ninguém mede a vazão / o teu é torneira pingando no chão'],
['Mitologia nórdica','Ragnarök','É o conflito final em que deuses como Odin e Thor caem, e depois um novo mundo surge.','Narrado nas Eddas, textos da Islândia medieval.','fim, renascimento, batalha','Anuncie o fim de um reinado.','Teu reinado acabou, é o teu Ragnarök / cai teu trono no grave, nasce outro no meu toque'],
['Tecnologia','Prensa de Gutenberg','Por volta de 1450, a prensa de tipos móveis de Gutenberg acelerou a circulação de livros na Europa.','A impressão já existia antes na Ásia.','palavra, cópia, alcance','Ataque quem só copia.','Gutenberg fez a cópia pra espalhar o saber / tu copia os outros e não tem o que dizer'],
['História','Revolta dos Búzios','Em 1798, em Salvador, o movimento defendeu república, igualdade e o fim da dominação portuguesa.','Também chamada de Conjuração Baiana ou dos Alfaiates.','igualdade, povo, coragem','Mostre que ideia forte vem do povo.','Alfaiate costurou liberdade em Salvador / eu costuro cada linha, tu remenda sem valor'],
['Games','Xadrez contra a máquina','Em 1997, o computador Deep Blue, da IBM, venceu o campeão mundial Garry Kasparov num match.','Marco na história da computação.','estratégia, cálculo, xeque','Fale em prever o próximo lance.','Eu calculo teu lance antes de tu pensar / é xeque na primeira, nem precisa voltar'],
['Mitologia romana','Jano, de duas faces','Jano era o deus dos começos e das passagens, representado com duas faces.','O nome do mês de janeiro costuma ser ligado a ele.','começo, porta, duas caras','Ataque a falsidade.','Tu tem cara de Jano, uma frente, outra atrás / mas nenhuma das duas sabe o que o beat faz'],
['Ciência','Diamante e grafite','Os dois são feitos de carbono; muda a forma como os átomos se organizam.','O diamante é muito duro; o grafite se desfaz no papel.','pressão, estrutura, valor','Mesma origem, resultados diferentes.','Mesmo carbono, mas a pressão nos separou / eu virei diamante, teu grafite borrou'],
['Sociedade','Voto feminino','No Brasil, o Código Eleitoral de 1932 reconheceu o direito de voto às mulheres.','Foi resultado de anos de mobilização.','direito, conquista, voz','Fale de voz que se conquista.','Voz não se pede, se conquista na história / a minha abre caminho, a tua pede memória'],
['Cultura do mundo','Kintsugi','Técnica japonesa que conserta cerâmica com laca e pó de ouro, deixando a emenda visível.','Valoriza a história da peça.','cicatriz, conserto, valor','Transforme uma falha em força.','Tu aponta minha falha, eu passo ouro na trinca / o que era rachadura hoje é o que mais brinca'],
['Cinema','Os irmãos Lumière','Em 28 de dezembro de 1895, em Paris, eles fizeram uma sessão paga de cinema que virou marco da história.','A lenda do público fugindo de um trem na tela não tem boa comprovação.','cena, estreia, imagem','Fale de estreia ou de cena armada.','Teu show é só um filme que o povo já viu / o meu é a estreia que a sala aplaudiu'],
['Anime','Astro Boy','Criado por Osamu Tezuka, ganhou em 1963 uma série de TV que marcou a história do anime.','Tezuka é chamado de deus do mangá no Japão.','pioneiro, criação, traço','Contraponha quem abre caminho e quem copia.','Fui Tezuka no traço, inventei minha estrada / tu é cópia da cópia, não desenha nada'],
['Games','A estreia de Mario','O personagem apareceu no jogo Donkey Kong, de 1981, ainda chamado de Jumpman.','Depois virou o mascote da Nintendo.','fase, pulo, evolução','Mostre evolução: todo mundo começa pequeno.','Comecei pulando barril, sem nome na tela / hoje zerei tua fase e tu preso naquela'],
['Cinema brasileiro','Glauber Rocha','Cineasta baiano de Vitória da Conquista, dirigiu Deus e o Diabo na Terra do Sol, de 1964.','É um dos nomes centrais do Cinema Novo.','sertão, câmera, ideia','Valorize ideia forte com poucos recursos.','Uma ideia na mente, o sertão na visão / tu tem toda a estrutura e não tem direção'],
['Literatura','Machado de Assis','Foi o primeiro presidente da Academia Brasileira de Letras, fundada em 1897.','Autor de Dom Casmurro.','dúvida, escrita, ironia','Use a dúvida famosa sobre Capitu.','Tua história é Capitu, ninguém sabe se é real / eu escrevo com ironia e te deixo no final'],
['Literatura','Carolina Maria de Jesus','Catadora de papel, publicou em 1960 Quarto de Despejo, a partir de seus diários.','O livro foi traduzido para vários idiomas.','diário, favela, voz','Fale de escrever a própria realidade.','Carolina fez do resto um livro que o mundo leu / tu teve tudo na mão e nada escreveu'],
['História da Bahia','Revolta dos Malês','Em 1835, africanos escravizados, muitos deles muçulmanos, se levantaram em Salvador.','Foi uma das maiores revoltas urbanas de escravizados no Brasil.','coragem, união, liberdade','Fale de organização contra a força.','Coragem de malê não se compra na feira / eu venho organizado, tu vem de bobeira'],
['História','A primeira capital','Salvador foi fundada em 1549 e foi capital do Brasil até 1763.','Depois a capital passou para o Rio de Janeiro.','origem, capital, raiz','Puxe o orgulho de origem.','Sou da primeira capital, respeita o endereço / tu quer o fim da história sem saber o começo'],
['Personalidades','Maria Quitéria','Ela se vestiu de homem para se alistar e lutou pela independência.','Nasceu na região de Feira de Santana.','disfarce, bravura, farda','Fale de coragem que não pede licença.','Quitéria não pediu vaga, foi lá e tomou / teu medo pediu licença e nunca chegou'],
['Cultura da Bahia','Olodum','Nasceu em 1979, no Pelourinho, e ajudou a espalhar o samba-reggae.','Também desenvolve trabalho social.','tambor, ladeira, coletivo','Fale de força coletiva.','Sou tambor do Olodum, faço a ladeira tremer / teu barulho é de lata, ninguém quer saber'],
['Ciência','Três corações','O polvo tem três corações e sangue azulado.','Dois corações mandam sangue para as brânquias.','coração, vida, fôlego','Exalte o fôlego.','Sou polvo na batalha, três corações no peito / tu cansa no primeiro e sai do mesmo jeito'],
['Ciência','Marie Curie','Ganhou o Nobel de Física em 1903 e o de Química em 1911.','Foi a primeira pessoa a receber dois prêmios Nobel.','persistência, ciência, brilho','Fale de vencer duas vezes.','Curie levou dois pra ninguém dizer que é sorte / eu volto no segundo round ainda mais forte'],
['Filosofia','Sócrates sem livros','Ele não deixou nada escrito: conhecemos suas ideias por outros, como Platão.','Ensinava fazendo perguntas.','pergunta, legado, diálogo','Encurrale com perguntas.','Nem precisei escrever pra ficar na memória / te faço uma pergunta e acaba tua história'],
['Filosofia','O rio de Heráclito','A ideia atribuída a ele é que não se entra duas vezes no mesmo rio.','Tudo está em mudança.','mudança, fluxo, tempo','Diga que o rival parou no tempo.','O rio já passou, eu mudei de corrente / tu repete a mesma rima achando que é diferente'],
['Mitologia grega','O voo de Ícaro','Com asas de penas e cera, voou perto demais do Sol, a cera derreteu e ele caiu.','O pai, Dédalo, tinha feito o aviso.','voo, orgulho, queda','Ataque o excesso de confiança.','Voou com asa de cera pensando que era rei / o calor do meu verso derreteu, eu avisei'],
['Mitologia grega','Calcanhar de Aquiles','O herói era quase invulnerável, menos no calcanhar.','Essa versão vem de relatos posteriores à Ilíada.','fraqueza, alvo, defesa','Aponte o ponto fraco.','Tua marra é armadura, mas eu já vi a falha / achei teu calcanhar no começo da batalha'],
['Psicologia','Efeito holofote','Tendemos a achar que os outros reparam em nós mais do que reparam.','Descrito em estudos de Gilovich e colegas, em 2000.','atenção, ego, nervosismo','Desmonte quem se acha o centro.','Tu jura que o holofote só mira no teu rosto / a plateia nem te viu, só lamento o teu desgosto'],
['Geografia','Deserto do Atacama','No Chile, é um dos lugares mais secos do planeta.','Há pontos com raríssimo registro de chuva.','seca, vazio, sede','Chame a rima do rival de seca.','Tua rima é Atacama, nunca vi tão seca / eu chego em temporal e tu corre da beca'],
['Tecnologia','O 14-bis','Em 1906, em Paris, Santos-Dumont voou com o 14-bis diante do público.','Os irmãos Wright voaram antes, em 1903, e a primazia gera debate.','voo, invenção, altura','Fale de subir à vista de todos.','Dumont subiu na frente pra ninguém duvidar / eu rimo em praça aberta, tu só sabe falar'],
['Sociedade','Constituição de 1988','Ficou conhecida como Constituição Cidadã por ampliar direitos.','Veio depois do fim da ditadura militar.','direito, cidadania, lei','Use a ideia de regra que vale para todos.','A roda tem uma lei e ela vale pra geral / respeito é o artigo que tu leu muito mal']];
// [técnica, provocação, objetivo, explicação da técnica, exemplo de resposta]
const DESAFIOS=[
['Contradição','Você é um livro, mas parece que nunca foi lido.','Explore a contradição.','Mostre que a frase do rival se volta contra ele.','Se ninguém me leu, como tu sabe o que eu sou? / Julgou pela capa e na capa ficou'],
['Inversão','Você fala de liberdade, mas vive preso às próprias desculpas.','Responda invertendo o argumento.','Pegue a acusação e devolva ao autor.','Preso é quem precisa da minha vida pra rimar / tu fez de mim tua cela e não consegue escapar'],
['Desconstrução','Você se diz uma estrela, mas só aparece quando alguém acende a luz.','Desmonte a comparação e contra-ataque.','Questione a premissa: ela está mesmo certa?','Estrela brilha sozinha, tu errou a lição / de dia eu não sumi, é que o Sol ofusca a visão'],
['Analogia','Teu flow é sempre igual.','Responda com uma analogia.','Compare a situação com outra que o público entende rápido.','Igual é o mar pra quem olha da calçada / quem mergulha sabe que cada onda é uma parada'],
['Comparação','Tu é pequeno demais pra essa roda.','Transforme pequeno em vantagem.','Use “como” ou “igual” para criar imagem.','Pequeno igual faísca no meio do capim / quando tu percebeu, já tava tudo em mim'],
['Metáfora','Tu não tem história.','Responda com uma metáfora.','Diga que uma coisa é outra, sem usar “como”.','Sou a primeira página, a caneta tá na mão / tu é nota de rodapé pedindo atenção'],
['Ataque argumentativo','Eu ganho porque sou mais antigo.','Ataque a lógica do rival.','Separe o fato da conclusão que ele tirou.','Tempo de estrada não é prova de chegada / tem quem anda dez anos em volta da mesma calçada'],
['Bate-volta','Cadê tua rima?','Responda em apenas dois versos.','Rapidez: use a última palavra do rival.','Tá aqui a rima, chegou sem aviso / a tua ficou presa no improviso que eu piso'],
['Resposta a provocação','Ninguém aqui te conhece.','Responda sem perder a calma.','Aceite parte da frase e vire o sentido.','Melhor, que a surpresa é minha munição / hoje sai conhecido e tu sai de lição'],
['Raciocínio inesperado','Eu sou o fogo dessa batalha.','Fuja do óbvio (não responda só com água).','Procure um ângulo que o rival não previu.','Se tu é fogo, eu não preciso te apagar / é só tirar a plateia, que tu para de queimar'],
['Contradição','Tu fala muito e não diz nada.','Explore a contradição.','Mostre que a frase se volta contra quem disse.','Cortei o que sobra, deixei a lâmina fina / se tu não entendeu, volta e estuda a rima'],
['Inversão','Volta pra casa, aqui não é teu lugar.','Devolva a acusação.','Faça o ataque virar contra o autor.','Lugar não se ganha, se ocupa rimando / enquanto tu expulsa, eu já tô ficando'],
['Desconstrução','Teu verso é decorado.','Desmonte a afirmação.','Questione a premissa do rival.','Decorei foi teu jeito, previsível demais / eu respondo agora o que tu nem pensou atrás'],
['Desconstrução','Eu sou o rei dessa roda.','Desmonte a afirmação.','Questione a premissa do rival.','Rei que precisa avisar tá com medo do povo / quem manda não grita, a roda escolhe de novo'],
['Comparação','Tu só tem plateia porque trouxe os amigos.','Crie uma comparação.','Use “como” ou “igual” para criar imagem.','Amigo é como raiz, me segura no chão / tu veio igual folha solta, sem sustentação'],
['Contradição','Teu tempo já passou.','Explore a contradição.','Mostre que a frase se volta contra quem disse.','Se o tempo passou, por que tu tá com pressa? / relógio que me mede atrasa na promessa'],
['Inversão','Tu treme quando pega o mic.','Devolva a acusação.','Faça o ataque virar contra o autor.','Treme quem carrega o peso do que sente / tua mão tá firme porque a rima é ausente'],
['Desconstrução','Eu já ganhei várias batalhas.','Desmonte a afirmação.','Questione a premissa do rival.','Troféu na estante não rima por ti / o que tu fez ontem não ganha aqui'],
['Analogia','Tua roupa é mais bonita que tua rima.','Responda com uma analogia.','Compare com algo que o público entende rápido.','Roupa é a capa do livro, a rima é a história / tu parou na capa e não guardou na memória'],
['Comparação','Você é só mais um.','Crie uma comparação.','Use “como” ou “igual” para criar imagem.','Mais um como o degrau que completa a subida / sem ele tu tropeça e não sai da descida'],
['Contradição','Eu vim te ensinar.','Explore a contradição.','Mostre que a frase se volta contra quem disse.','Professor que não escuta não passa lição / a prova é agora e tu zerou a questão'],
['Inversão','Tu copia o estilo dos outros.','Devolva a acusação.','Faça o ataque virar contra o autor.','Aprendi com os grandes e botei meu sotaque / tu nem pra aprender, só repete o ataque'],
['Desconstrução','Meu flow é um tsunami.','Desmonte a afirmação.','Questione a premissa do rival.','Onda grande faz barulho e depois recua / eu sou a ladeira, água desce e eu fico na rua'],
['Analogia','Tu nunca vai chegar longe.','Responda com uma analogia.','Compare com algo que o público entende rápido.','Longe é relativo pra quem não saiu / eu já tô no caminho que tu nem viu'],
['Comparação','Sua rima não tem peso.','Crie uma comparação.','Use “como” ou “igual” para criar imagem.','Leve como a pena que assina a sentença / a tua é que nem tijolo, pesa e não pensa'],
['Contradição','Eu sou espinho, não encosta.','Explore a contradição.','Mostre que a frase se volta contra quem disse.','Espinho protege, mas quem brilha é a flor / tu só machuca, não tem cheiro nem cor'],
['Inversão','Tu veio de longe pra passar vergonha.','Devolva a acusação.','Faça o ataque virar contra o autor.','Peguei dois buzus pra chegar nesse chão / vergonha é morar perto e não ter disposição'],
['Desconstrução','Minha mente é uma máquina.','Desmonte a afirmação.','Questione a premissa do rival.','Máquina repete o que foi programado / eu crio na hora, tu trava calado'],
['Analogia','Tu não aguenta um segundo round.','Responda com uma analogia.','Compare com algo que o público entende rápido.','Segundo round é a prorrogação do jogo / quem goleia no primeiro não precisa de novo'],
['Comparação','Ninguém vai lembrar de você.','Crie uma comparação.','Use “como” ou “igual” para criar imagem.','Eu fico igual refrão que não sai da memória / tu é como aviso que ninguém lê a história']];
// palavra: associações
const PALAVRAS=`labirinto: caminho,confusão,saída,enigma,minotauro,perdido,escolhas,armadilha,direção,obstáculo
revolução: liberdade,protesto,mudança,resistência,barricada,poder,povo,conflito,ideologia
mar: maré,jangada,sal,pescador,horizonte,naufrágio,Iemanjá,farol,profundeza
tambor: couro,terreiro,Olodum,batida,ancestral,pulso,Pelourinho,mão,chamado
espelho: reflexo,vaidade,Narciso,verdade,imagem,rachadura,identidade,moldura,duplo
relógio: ponteiro,atraso,pressa,alarme,ampulheta,prazo,memória,ciclo,paciência
coroa: rei,trono,herança,poder,queda,ouro,espinho,responsabilidade,sucessão
ponte: travessia,margem,ligação,abismo,pedágio,diálogo,arco,passagem
semente: raiz,terra,colheita,paciência,broto,origem,chuva,futuro
máscara: carnaval,disfarce,teatro,identidade,falsidade,fantasia,segredo,personagem
quilombo: Palmares,Zumbi,Dandara,refúgio,resistência,comunidade,liberdade,memória
xadrez: peão,rainha,xeque,estratégia,sacrifício,tabuleiro,lance,paciência
vulcão: lava,cinza,Pompeia,pressão,erupção,calor,silêncio,cratera
biblioteca: Alexandria,estante,silêncio,saber,arquivo,pergaminho,pesquisa,leitor
tempo: ruga,saudade,calendário,passado,espera,herança,instante,eternidade
rua: esquina,asfalto,buzu,roda,poste,ambulante,madrugada,sobrevivência
fênix: cinza,renascer,fogo,asa,ciclo,superação,mito,recomeço
bússola: norte,rumo,navegador,mapa,expedição,escolha,magnetismo,destino
silêncio: pausa,segredo,respeito,vazio,censura,meditação,eco,tensão
ouro: garimpo,cobiça,medalha,riqueza,brilho,Midas,colônia,valor
capoeira: berimbau,ginga,roda,mestre,rasteira,esquiva,Angola,cordão
guerra: trincheira,trégua,soldado,estratégia,ruína,paz,fronteira,Troia
sonho: travesseiro,desejo,pesadelo,meta,ilusão,despertar,esperança,plano
microfone: palco,voz,plateia,eco,fio,rima,coragem,volume
chuva: telhado,enchente,arco-íris,lama,colheita,trovão,guarda-chuva,alívio
prisão: grade,sentença,cela,fuga,culpa,chave,justiça,rotina
espaço: órbita,cometa,astronauta,gravidade,galáxia,foguete,vácuo,Lua
feira: barraca,pregão,farinha,dendê,troco,freguês,balança,cheiro
Cavalo de Troia: presente,armadilha,infiltrado,cerco,astúcia,Ulisses,portão,traição
internet: algoritmo,rede,senha,viral,cancelamento,tela,anonimato,meme
farol: luz,costa,navio,alerta,noite,rocha,guia,Barra
ladeira: subida,Pelourinho,pedra,suor,fôlego,descida,casario,carrinho
dendê: azeite,acarajé,baiana,tabuleiro,moqueca,palma,cor,África
feitiço: encanto,magia,poção,caldeirão,quebra,desejo,mistério,lua
oceano: abismo,corrente,baleia,continente,travessia,azul,maré,vastidão
deserto: areia,sede,miragem,camelo,duna,solidão,oásis,calor
floresta: mata,trilha,copa,onça,raiz,sombra,Amazônia,desmatamento
montanha: pico,escalada,neve,eco,vista,esforço,altitude,cume
estrada: viagem,curva,pedágio,placa,destino,poeira,carona,retorno
janela: vidro,paisagem,cortina,vizinho,espera,brisa,moldura,oportunidade
porta: chave,entrada,saída,fechadura,visita,convite,batida,limiar
escada: degrau,subida,corrimão,queda,progresso,topo,porão,paciência
fogo: brasa,fumaça,fogueira,incêndio,calor,Prometeu,cinza,paixão
água: fonte,sede,gelo,vapor,rio,pureza,enchente,vida
vento: brisa,furacão,pipa,vela,sopro,poeira,direção,liberdade
pedra: muralha,diamante,tropeço,escultura,alicerce,Sísifo,estilingue,dureza
sangue: veia,linhagem,sacrifício,pulso,doação,ferida,parentesco,coragem
sombra: silhueta,árvore,eclipse,segredo,medo,frescor,dupla,contorno
herói: capa,jornada,sacrifício,vilão,coragem,povo,queda,lenda
vilão: plano,sombra,vingança,trama,gargalhada,motivo,antagonista,queda
império: conquista,Roma,exército,tributo,imperador,expansão,ruína,colônia
pirâmide: faraó,Egito,areia,tumba,base,topo,hierarquia,múmia
oráculo: profecia,Delfos,destino,enigma,consulta,visão,aviso,templo
odisseia: Ulisses,retorno,sereia,ciclope,Ítaca,Penélope,jornada,tempestade
alquimia: chumbo,transformação,laboratório,elixir,fórmula,segredo,mistura,busca
átomo: núcleo,elétron,molécula,energia,fissão,partícula,matéria,modelo
vacina: agulha,imunidade,pesquisa,prevenção,vírus,campanha,dose,anticorpo
robô: circuito,automação,programa,sensor,fábrica,androide,comando,metal
câmera: foco,lente,flash,enquadramento,memória,registro,ângulo,pose
livro: página,capítulo,autor,capa,marcador,história,prefácio,leitor
pintura: tela,pincel,tinta,museu,retrato,cor,traço,assinatura
circo: lona,palhaço,trapézio,picadeiro,mágico,equilíbrio,aplauso,risco
futebol: gol,drible,torcida,pênalti,várzea,apito,camisa,prorrogação
boxe: ringue,luva,assalto,nocaute,guarda,cinturão,gongo,treino
pipa: linha,vento,laje,cerol,rabiola,céu,infância,corte
berimbau: cabaça,arame,baqueta,toque,roda,ginga,biriba,caxixi
carnaval: trio,abadá,bloco,fantasia,Momo,circuito,folia,cordeiro
favela: viela,laje,comunidade,mutirão,talento,desigualdade,vizinhança,morro
escola: lousa,recreio,prova,caderno,professor,lição,carteira,formatura
hospital: plantão,cura,leito,diagnóstico,urgência,enfermeira,receita,alta
tribunal: juiz,réu,prova,veredito,defesa,acusação,testemunha,martelo
mercado: preço,oferta,fila,carrinho,consumo,troco,concorrência,estoque
navio: âncora,convés,porto,capitão,casco,carga,rota,motim
trem: trilho,estação,vagão,apito,partida,maquinista,passageiro,túnel
avião: asa,turbulência,aeroporto,piloto,decolagem,pouso,nuvem,escala
sino: igreja,badalada,aviso,hora,bronze,torre,festa,luto
chave: segredo,porta,cofre,solução,cadeado,acesso,cópia,chaveiro
corrente: elo,prisão,força,união,ruptura,peso,algema,sequência
rede: pesca,balanço,descanso,internet,gol,armadilha,conexão,nó
balança: justiça,peso,equilíbrio,medida,feira,prato,comparação,decisão
veneno: serpente,antídoto,dose,inveja,frasco,traição,intoxicação,língua
remédio: cura,bula,dose,farmácia,amargo,alívio,receita,solução
lua: fase,maré,eclipse,cratera,lobo,noite,São Jorge,astronauta
sol: aurora,verão,eclipse,energia,bronze,meio-dia,calor,girassol
estrela: constelação,brilho,desejo,fama,guia,céu,distância,cadente
trovão: raio,nuvem,estrondo,Xangô,Thor,susto,temporal,anúncio
raiz: árvore,origem,ancestral,sustento,terra,profundidade,tradição,mandioca
asa: voo,pena,pássaro,Ícaro,liberdade,anjo,impulso,queda
ferro: ferrugem,forja,aço,Ogum,martelo,trilho,resistência,bigorna
diamante: carbono,pressão,joia,lapidação,brilho,dureza,mina,valor`;
