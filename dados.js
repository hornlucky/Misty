// Misty: conteúdo. Significados seguem a tradição Rider-Waite-Smith (1909).

// [nome, numeral, arquétipo, palavra-chave, luz, sombra, conselho da Lily, sim/não]
const MAIORES = [
  ["O Louco", "0", "A Inocente", "salto", "Um começo sem garantia. A vida pede leveza, curiosidade e um primeiro passo antes do mapa pronto.", "Impulso sem escuta. Fugir pode se parecer muito com ser livre.", "Dê um passo pequeno hoje. Só um.", 1],
  ["O Mago", "I", "A Criadora", "vontade", "Os recursos já estão na mesa. Foco, palavra e ação transformam desejo em coisa real.", "Talento disperso, promessa demais, ou alguém usando charme como truque.", "Escolha uma ferramenta e use até o fim.", 1],
  ["A Sacerdotisa", "II", "A Guardiã do Mistério", "intuição", "Você sabe mais do que admite. O silêncio e os sonhos trazem a resposta que a pressa esconde.", "Segredos, frieza, ou o hábito de calar a própria voz interna.", "Não responda ainda. Escute primeiro.", 0],
  ["A Imperatriz", "III", "A Mãe Criativa", "fertilidade", "Abundância, prazer e corpo. O que é nutrido com carinho cresce.", "Cuidar de todos e secar por dentro. Dependência ou bloqueio criativo.", "Dê a si o cuidado que você oferece.", 1],
  ["O Imperador", "IV", "A Soberana", "estrutura", "Limite, ordem e proteção. Uma base firme sustenta o que você quer construir.", "Controle, rigidez, autoridade que não escuta.", "Coloque uma regra clara e cumpra.", 1],
  ["O Hierofante", "V", "A Mestra", "tradição", "Aprendizado, rito e pertencimento. Uma pessoa mais experiente pode abrir o caminho.", "Seguir regras que já não são suas. Dogma no lugar de fé.", "Pergunte de quem é essa crença.", 1],
  ["Os Enamorados", "VI", "A Amante", "escolha", "Encontro, desejo e alinhamento. Uma escolha feita com o coração inteiro.", "Indecisão, desarmonia, querer dois caminhos ao mesmo tempo.", "Escolha o que combina com quem você é.", 1],
  ["O Carro", "VII", "A Guerreira", "direção", "Vitória por foco. Forças opostas andam juntas quando você segura as rédeas.", "Correr sem destino, ou empurrar algo que pede pausa.", "Decida o rumo antes da velocidade.", 1],
  ["A Força", "VIII", "A Domadora", "coragem", "Poder com doçura. A paciência doma o que o grito só assusta.", "Dúvida de si, raiva engolida, energia gasta em provar valor.", "Fale baixo. Fique firme.", 1],
  ["O Eremita", "IX", "A Sábia", "recolhimento", "Hora de se afastar do ruído. A lanterna ilumina só o próximo passo, e basta.", "Isolamento, teimosia, medo de ser vista.", "Reserve uma hora sem ninguém.", 0],
  ["A Roda da Fortuna", "X", "A Tecelã do Destino", "ciclo", "O giro chegou. O que estava parado se move, e a sorte muda de lado.", "Repetir o mesmo padrão e chamar de azar.", "Note o que está se repetindo.", 1],
  ["A Justiça", "XI", "A Juíza", "verdade", "Causa e efeito. Clareza, acordos justos e responsabilidade.", "Desequilíbrio, meia verdade, dureza com você mesma.", "Diga o fato sem enfeite.", 0],
  ["O Enforcado", "XII", "A Iniciada", "entrega", "Uma pausa que muda o olhar. Soltar o controle revela outro ângulo.", "Sacrifício inútil, espera sem fim, papel de vítima.", "Olhe para isso de cabeça para baixo.", 0],
  ["A Morte", "XIII", "A Transmutadora", "fim", "Um ciclo termina para outro respirar. É transformação, quase nunca algo literal.", "Segurar o que já acabou. Medo da mudança.", "Nomeie o que terminou.", -1],
  ["A Temperança", "XIV", "A Alquimista", "medida", "Mistura, cura e tempo certo. Os extremos se conversam.", "Excesso, pressa, falta de ritmo.", "Metade disso, com mais calma.", 1],
  ["O Diabo", "XV", "A Tentação", "desejo", "O desejo mostra onde você está presa e também onde está viva. Olhe sem culpa.", "Vício, posse, ciúme, laços que apertam.", "Veja a corrente. Ela está frouxa.", -1],
  ["A Torre", "XVI", "A Destruidora de Ilusões", "ruptura", "O que era falso cai depressa. Assusta, mas abre espaço e luz.", "Adiar o inevitável, viver esperando o desastre.", "Não conserte. Deixe cair.", -1],
  ["A Estrela", "XVII", "A Curadora", "esperança", "Depois da queda, água fresca. Fé, inspiração e cura que chega aos poucos.", "Desânimo, comparação, esquecer o próprio brilho.", "Faça um pedido e um gesto.", 1],
  ["A Lua", "XVIII", "A Bruxa", "inconsciente", "Sonhos, ciclos e intuição forte. Nem tudo é o que parece à noite.", "Ansiedade, engano, fantasia no lugar do fato.", "Espere amanhecer para decidir.", 0],
  ["O Sol", "XIX", "A Criança Divina", "alegria", "Clareza, vitalidade e sucesso. Você pode ser vista sem se esconder.", "Alegria adiada, otimismo que não olha os detalhes.", "Apareça.", 1],
  ["O Julgamento", "XX", "A Renascida", "chamado", "Um despertar. O passado é perdoado e algo chama você pelo nome.", "Autocrítica, culpa antiga, ignorar o chamado.", "Responda ao que insiste em chamar.", 1],
  ["O Mundo", "XXI", "A Dançarina", "plenitude", "Conclusão bonita. Um ciclo se fecha inteiro e você colhe.", "Faltou o último passo. Dificuldade de encerrar.", "Celebre antes de recomeçar.", 1]
];

const NUM = ["Ás", "Dois", "Três", "Quatro", "Cinco", "Seis", "Sete", "Oito", "Nove", "Dez", "Valete", "Cavaleiro", "Rainha", "Rei"];
const NAIPES = {
  c: { nome: "Copas", el: "água", tema: "sentimentos e vínculos", cor: "#5f86ff" },
  o: { nome: "Ouros", el: "terra", tema: "corpo, dinheiro e trabalho", cor: "#c987e6" },
  e: { nome: "Espadas", el: "ar", tema: "mente, palavras e conflitos", cor: "#c3d6ff" },
  p: { nome: "Paus", el: "fogo", tema: "desejo, energia e criação", cor: "#ff5470" }
};

// por naipe: [palavra-chave, luz, sombra, sim/não]
const MENORES = {
  c: [
    ["amor novo", "O coração transborda. Um afeto, uma cura ou uma fase sensível começa.", "Emoção represada. Falta se dar o amor que você espera de fora.", 1],
    ["união", "Troca verdadeira entre dois. Atração, parceria e respeito.", "Desencontro, ou um dando mais que o outro.", 1],
    ["celebração", "Amigas, brinde e apoio. A alegria cresce em roda.", "Fofoca, excesso, sentir-se fora do grupo.", 1],
    ["tédio", "Algo é oferecido e você nem viu. Olhe de novo antes de recusar.", "A apatia passa. Você volta a querer.", 0],
    ["luto", "Dói o que foi perdido. Ainda há duas taças de pé atrás de você.", "Aceitação. O olhar volta para o que ficou.", -1],
    ["nostalgia", "Memórias doces, reencontros, gentileza simples.", "Viver no passado ou idealizar alguém.", 1],
    ["ilusão", "Muitas opções e muito brilho. Nem toda taça tem o que promete.", "A névoa abaixa. Você enxerga e escolhe.", 0],
    ["partida", "Ir embora do que não preenche, mesmo sem briga.", "Medo de sair, ou voltar para o mesmo lugar.", -1],
    ["desejo realizado", "A carta do pedido atendido. Satisfação e prazer.", "Ter tudo e sentir falta de algo por dentro.", 1],
    ["harmonia", "Amor maduro, família escolhida, paz em casa.", "A imagem perfeita racha. Fale do que incomoda.", 1],
    ["mensagem doce", "Um convite, uma surpresa, uma ideia sensível.", "Imaturidade emocional ou drama à toa.", 1],
    ["romance", "Alguém ou algo chega com encanto e poesia.", "Promessa bonita, pouca presença.", 1],
    ["empatia", "Intuição e escuta profunda. Você sente antes de saber.", "Absorver a dor de todo mundo.", 1],
    ["maturidade afetiva", "Calma em mar agitado. Emoção com governo.", "Frieza, manipulação ou sentimento engolido.", 1]
  ],
  o: [
    ["semente", "Uma oportunidade concreta: trabalho, dinheiro ou saúde.", "Chance adiada, plano sem base.", 1],
    ["malabarismo", "Muitas coisas no ar, e você dá conta com ritmo.", "Sobrecarga. Algo precisa cair.", 0],
    ["parceria", "Trabalho em equipe e talento reconhecido.", "Falta de combinado, esforço que ninguém vê.", 1],
    ["segurança", "Guardar é sábio. Prender demais impede a troca.", "Soltar o controle, gastar ou finalmente dividir.", 0],
    ["escassez", "Fase apertada, sensação de ficar do lado de fora. Há ajuda por perto.", "A recuperação começa. Aceite a mão.", -1],
    ["generosidade", "Dar e receber em equilíbrio. Apoio que chega.", "Ajuda com cobrança escondida.", 1],
    ["paciência", "Você plantou. Agora avalie e espere crescer.", "Pressa, frustração, investimento no lugar errado.", 0],
    ["dedicação", "Repetição que vira maestria. Capricho.", "Perfeccionismo ou trabalho sem sentido.", 1],
    ["independência", "Prazer no que é seu. Luxo merecido, companhia de si.", "Valor medido só pelo que se tem.", 1],
    ["legado", "Estabilidade, família, raízes que duram.", "Conflito por dinheiro ou herança.", 1],
    ["estudo", "Uma aprendiz atenta. Bom começo prático.", "Muito plano, pouca prática.", 1],
    ["constância", "Devagar e sem falhar. Confiável.", "Rotina que virou prisão.", 1],
    ["cuidado prático", "Lar, corpo e dinheiro bem tratados.", "Cuidar de tudo e se deixar por último.", 1],
    ["prosperidade", "Riqueza construída, mão generosa.", "Teimosia, apego a status.", 1]
  ],
  e: [
    ["clareza", "Uma verdade corta a confusão. Ideia nova.", "Pensamento confuso, palavra dura demais.", 1],
    ["impasse", "Olhos vendados, coração protegido. Falta uma informação.", "A venda cai. Hora de decidir.", 0],
    ["dor", "Coração ferido por uma verdade. Chorar também é limpar.", "A ferida fecha. Perdão possível.", -1],
    ["descanso", "Trégua. Repouso antes de voltar.", "Exaustão ignorada, ou o retorno à ação.", 0],
    ["conflito", "Vencer pode custar caro. Vale essa briga?", "Vontade de fazer as pazes.", -1],
    ["travessia", "Afastar-se de águas agitadas. O alívio vem aos poucos.", "Bagagem antiga, dificuldade de seguir.", 1],
    ["estratégia", "Alguém age pelas costas, ou você precisa de tática.", "O segredo aparece. Honestidade alivia.", -1],
    ["prisão mental", "As amarras estão frouxas. O medo aperta mais que a corda.", "Você se solta e vê a saída.", -1],
    ["angústia", "Noite longa, pensamento que gira. À luz do dia, é menor.", "O pior da ansiedade passa. Converse com alguém.", -1],
    ["fundo", "Acabou. Doeu. O céu atrás já clareia.", "Recuperação lenta, recusa em virar a página.", -1],
    ["curiosidade", "Mente alerta, perguntas certas, notícia chegando.", "Fofoca, palavra solta.", 0],
    ["ímpeto", "Avanço rápido e direto ao ponto.", "Atropelo. Falar antes de pensar.", 0],
    ["lucidez", "Mulher que viu muito e não se engana. Limites claros.", "Amargura, frieza como escudo.", 0],
    ["razão", "Decisão justa, com lógica e ética.", "Autoridade fria, manipulação pela palavra.", 0]
  ],
  p: [
    ["faísca", "Tesão de viver. Uma ideia acende.", "Energia travada, começo que não pega.", 1],
    ["visão", "O mundo na mão. Planejar o próximo horizonte.", "Medo de sair do conhecido.", 1],
    ["expansão", "Os navios estão a caminho. O que você lançou volta.", "Atraso, plano curto demais.", 1],
    ["festa", "Casa, união e comemoração.", "Tensão em casa, festa adiada.", 1],
    ["disputa", "Muitas vozes. Competição que pode ensinar.", "Conflito evitado, ou enfim resolvido.", 0],
    ["vitória", "Reconhecimento público. Aceite o aplauso.", "Ego, ou medo de se destacar.", 1],
    ["defesa", "Segure seu lugar. Você tem a vantagem.", "Cansaço de lutar, recuo.", 1],
    ["velocidade", "Tudo se move: mensagem, viagem, paixão.", "Pressa, ruído, espera forçada.", 1],
    ["resistência", "Cansada, mas de pé. Falta pouco.", "Desconfiança, muro alto demais.", 0],
    ["peso", "Você carrega o que não é só seu.", "Soltar, delegar, respirar.", -1],
    ["entusiasmo", "Novidade empolgante, espírito livre.", "Ideias que não saem do papel.", 1],
    ["aventura", "Paixão, coragem, partida repentina.", "Fogo de palha.", 1],
    ["magnetismo", "Confiança, calor, presença que atrai.", "Ciúme, insegurança disfarçada.", 1],
    ["liderança", "Visão grande e pulso para realizar.", "Impaciência, tirania.", 1]
  ]
};

const CARTAS = {};
MAIORES.forEach((m, i) => CARTAS[i] = { id: String(i), nome: m[0], num: m[1], arq: m[2], chave: m[3], luz: m[4], sombra: m[5], dica: m[6], sim: m[7], maior: true, cor: "#ff5470" });
for (const n in MENORES) MENORES[n].forEach((m, i) => CARTAS[n + (i + 1)] = {
  id: n + (i + 1), nome: `${NUM[i]} de ${NAIPES[n].nome}`, num: "", chave: m[0], luz: m[1], sombra: m[2], sim: m[3], naipe: n, cor: NAIPES[n].cor
});

const TIRAGENS = [
  { id: "conselho", nome: "Uma carta", sub: "Um conselho direto", pos: [["Conselho", "O que você precisa ouvir agora"]] },
  { id: "tempo", nome: "Três tempos", sub: "Passado, presente, caminho", pos: [["Passado", "O que trouxe você até aqui"], ["Presente", "A energia de agora"], ["Caminho", "Para onde isso tende, se nada mudar"]] },
  { id: "amor", nome: "Espelho do amor", sub: "Cinco cartas sobre um vínculo", pos: [["Você", "O que você leva para o vínculo"], ["A outra pessoa", "A energia que ela traz"], ["O laço", "O que existe entre vocês"], ["O nó", "O que atrapalha"], ["O conselho", "O que faz bem agora"]] },
  { id: "celta", nome: "Cruz Celta", sub: "Dez cartas, leitura profunda", pos: [["Situação", "O centro da questão"], ["Desafio", "O que cruza seu caminho"], ["Raiz", "A base, muitas vezes escondida"], ["Passado", "O que está saindo"], ["Consciente", "O que você almeja"], ["Próximo passo", "O que está chegando"], ["Você", "Como você se coloca"], ["Ao redor", "Pessoas e ambiente"], ["Esperança e medo", "O que você deseja e teme"], ["Desfecho", "Para onde tudo tende"]] }
];

const SIGNOS = [
  ["Áries", "fogo", "iniciativa", "Você age antes de explicar. Tem coragem, pressa e um jeito direto.", "abre portas no impulso e parece mais segura do que se sente"],
  ["Touro", "terra", "presença", "Você constrói devagar e aprecia o que é bom. Leal, sensorial e firme.", "transmite calma, e as pessoas se sentem seguras perto de você"],
  ["Gêmeos", "ar", "curiosidade", "Você pensa rápido, conecta tudo e muda de ideia sem culpa.", "chega conversando, leve e difícil de rotular"],
  ["Câncer", "água", "acolhimento", "Você sente o ambiente antes de entrar. Protege quem ama e guarda memórias.", "parece reservada até confiar, e então vira abrigo"],
  ["Leão", "fogo", "brilho", "Você tem calor, orgulho e generosidade. Precisa criar e ser vista.", "é notada ao entrar, mesmo quando não quer"],
  ["Virgem", "terra", "cuidado", "Você enxerga o detalhe que falta. Ajuda, organiza e melhora tudo.", "parece discreta e atenta, e observa mais do que fala"],
  ["Libra", "ar", "harmonia", "Você busca beleza e troca justa. Pesa os dois lados, às vezes demais.", "encanta com gentileza e tem senso estético natural"],
  ["Escorpião", "água", "intensidade", "Você vai ao fundo. Sente muito, percebe segredos e sabe renascer.", "tem um olhar que intimida e atrai ao mesmo tempo"],
  ["Sagitário", "fogo", "expansão", "Você precisa de horizonte. Otimista, franca e com fome de mundo.", "chega rindo, sincera e sempre de partida"],
  ["Capricórnio", "terra", "ambição", "Você pensa em longo prazo. Séria por fora, com humor seco e muita resistência.", "parece mais madura que a idade e inspira respeito"],
  ["Aquário", "ar", "originalidade", "Você enxerga o futuro e preza a liberdade. Pensa no coletivo, do seu jeito.", "parece diferente de todo mundo, e gosta disso"],
  ["Peixes", "água", "sensibilidade", "Você absorve o que está no ar. Criativa, intuitiva e compassiva.", "tem algo de sonho, difícil de definir"]
].map((s, i) => ({ i, nome: s[0], el: s[1], chave: s[2], texto: s[3], asc: s[4] }));

const LUA_EM = ["reage rápido e precisa de ação para se acalmar", "se acalma com conforto, toque e rotina", "precisa falar para entender o que sente", "sente tudo fundo e precisa de colo", "quer carinho declarado e atenção sincera", "organiza a casa quando a alma está bagunçada", "precisa de companhia e paz no ambiente", "guarda o que sente e ama sem meio-termo", "precisa de espaço e risada para se curar", "segura a emoção e demora a pedir ajuda", "observa o sentimento de longe antes de vivê-lo", "capta a emoção dos outros e precisa de silêncio"];

const PLANETAS = [
  ["Sun", "Sol", "sua essência"], ["Moon", "Lua", "seu mundo emocional"], ["Mercury", "Mercúrio", "como você pensa e fala"], ["Venus", "Vênus", "como você ama e sente prazer"], ["Mars", "Marte", "como você deseja e luta"],
  ["Jupiter", "Júpiter", "onde você expande"], ["Saturn", "Saturno", "onde você amadurece"], ["Uranus", "Urano", "onde você rompe"], ["Neptune", "Netuno", "onde você sonha"], ["Pluto", "Plutão", "onde você se transforma"]
];

// Lua de hoje na casa solar da pessoa (1 a 12)
const CASAS = [
  ["Você no centro", "A Lua passa pelo seu signo. Seu humor fica à flor da pele e sua presença, mais magnética. Bom dia para mudar algo em você.", "Vista a cor que você evita."],
  ["Valor", "O assunto é dinheiro, corpo e autoestima. Antes de comprar, sinta se é vontade ou vazio.", "Anote três coisas que você faz bem."],
  ["Palavra", "Mensagens, conversas e trajetos ganham peso. Alguém espera uma resposta sua.", "Mande a mensagem que está no rascunho."],
  ["Raiz", "A casa e a família chamam. O dia pede menos rua e mais ninho.", "Arrume um canto e acenda uma vela com segurança."],
  ["Prazer", "Paquera, arte e riso. Seu brilho sobe quando você brinca.", "Faça algo sem utilidade nenhuma."],
  ["Rotina", "O corpo cobra ritmo. Pequenos ajustes valem mais que grandes promessas.", "Resolva a pendência mais curta da lista."],
  ["O outro", "O espelho é a relação. O que incomoda no outro pode ser um recado para você.", "Pergunte antes de supor."],
  ["Profundezas", "Emoções fortes, intimidade e segredos. Bom para soltar o que pesa.", "Escreva e rasgue o que não quer mais carregar."],
  ["Horizonte", "Vontade de estudar, viajar e acreditar. A mente pede ar.", "Aprenda uma coisa que não tem a ver com nada."],
  ["Topo", "Trabalho e reputação em evidência. Você está sendo observada, e bem.", "Mostre um trabalho que você guardou."],
  ["Tribo", "Amigas, grupos e planos de futuro. Uma ideia cresce quando dividida.", "Chame alguém que faz você rir."],
  ["Véu", "Energia baixa e intuição alta. O dia pede silêncio, banho longo e sono.", "Anote o sonho assim que acordar."]
];
const VENUS_CASA = ["Você está mais atraente do que pensa.", "O amor vem pelo toque e pelo gesto prático.", "A conquista passa pela conversa.", "O afeto quer casa, comida e colo.", "Clima de paquera. Divirta-se.", "Amor é detalhe: alguém repara nos seus.", "Bom momento para acordos a dois.", "Desejo intenso. Cuidado com o ciúme.", "Alguém de outro mundo chama sua atenção.", "Admiração vira interesse.", "Uma amizade pode mudar de tom.", "Um sentimento guardado pede espaço."];

const FASES = [
  ["Lua nova", "plantar", "O céu está escuro e fértil. Tudo começa por dentro.", ["Apague as luzes e respire dez vezes, sem pressa.", "Escreva uma intenção no presente, como se já fosse.", "Leia em voz alta e guarde no Grimório."]],
  ["Lua crescente", "agir", "A primeira luz aparece. O desejo pede um gesto.", ["Releia sua última intenção.", "Escolha uma ação de cinco minutos e faça agora.", "Agradeça ao seu corpo por se mover."]],
  ["Quarto crescente", "decidir", "Metade luz, metade sombra. Surge o primeiro obstáculo.", ["Escreva o que está travando.", "Do lado, escreva o que depende só de você.", "Risque o resto."]],
  ["Lua gibosa crescente", "lapidar", "Quase cheia. Hora de ajustar os detalhes.", ["Repare no que já cresceu.", "Corte um excesso: um compromisso, uma culpa.", "Durma mais cedo."]],
  ["Lua cheia", "celebrar", "Tudo visível, tudo sentido. O pico do ciclo.", ["Prepare uma bebida quente, como cacau, e beba devagar.", "Olhe para a Lua, ou para a janela, por três minutos.", "Escreva o que floresceu e pelo que você agradece."]],
  ["Lua gibosa minguante", "partilhar", "A luz começa a descer. O que você aprendeu pode ajudar alguém.", ["Conte a uma amiga algo que você entendeu.", "Doe um objeto parado.", "Beba água e alongue os ombros."]],
  ["Quarto minguante", "soltar", "Metade se despede. Limpeza.", ["Limpe uma gaveta ou uma conversa do celular.", "Escreva o que você perdoa, até em você.", "Rasgue o papel."]],
  ["Lua minguante", "descansar", "O último fio de luz. Recolha-se.", ["Tome um banho longo, com atenção.", "Fique sem tela na última hora do dia.", "Não decida nada grande hoje."]]
];

const CICLO = [
  ["Menstrual", "Anciã", "inverno interno", "Recolhimento e visão. Descanse sem culpa.", "#e0355a"],
  ["Folicular", "Donzela", "primavera interna", "Energia que sobe. Bom para começar e aprender.", "#8fb0ff"],
  ["Ovulatória", "Mãe", "verão interno", "Presença e magnetismo. Bom para se mostrar e criar vínculos.", "#e9b9ff"],
  ["Lútea", "Feiticeira", "outono interno", "A verdade sem filtro. Bom para concluir e dizer não.", "#8a5bd6"]
];

const DEUSAS = {
  afrodite: ["Afrodite", "A Amante", "Você vive pelos sentidos. Cria, encanta e transforma o que toca. Seu poder é o prazer com presença.", "Agradar para ser escolhida.", "Rosa, cobre, espelho", "6"],
  artemis: ["Ártemis", "A Selvagem", "Você precisa de espaço. Livre, focada e leal às suas. Seu poder é a mira.", "Afastar quem chega perto demais.", "Arco, Lua crescente, floresta", "7"],
  atena: ["Atena", "A Estrategista", "Você pensa antes e vence depois. Lúcida, justa e criativa. Seu poder é a mente calma.", "Morar na cabeça e esquecer o corpo.", "Coruja, oliveira, escudo", "11"],
  persefone: ["Perséfone", "A Mística", "Você transita entre dois mundos. Sensível, profunda e intuitiva. Seu poder é descer e voltar.", "Deixar que decidam por você.", "Romã, narciso, noite", "2"],
  demeter: ["Deméter", "A Nutridora", "Você faz crescer. Generosa, constante e fértil em ideias. Seu poder é cuidar.", "Dar até secar.", "Trigo, pão, terra", "3"],
  hera: ["Hera", "A Rainha", "Você honra compromisso. Digna, leal e forte em aliança. Seu poder é a palavra dada.", "Medir seu valor pela relação.", "Pavão, coroa, romã", "4"],
  hestia: ["Héstia", "A Chama Interna", "Você é o centro calmo. Discreta, inteira e em paz com o silêncio. Seu poder é a presença.", "Sumir para não incomodar.", "Lareira, vela, círculo", "9"]
};
const QUIZ = [
  ["A noite é sua. Onde você está?", [["Num encontro que promete", "afrodite"], ["Numa trilha, sob as estrelas", "artemis"], ["Em casa, com uma vela acesa", "hestia"], ["Perdida num sonho ou num livro", "persefone"]]],
  ["O que fere mais fundo?", [["Traição", "hera"], ["Injustiça", "atena"], ["Não poder cuidar de quem amo", "demeter"], ["Perder minha liberdade", "artemis"]]],
  ["Uma amiga chega chorando.", [["Faço comida e dou colo", "demeter"], ["Ajudo a montar um plano", "atena"], ["Sinto junto, sem dizer nada", "persefone"], ["Fico ao lado dela, em silêncio", "hestia"]]],
  ["Seu maior poder de sedução.", [["O olhar e o corpo", "afrodite"], ["A inteligência", "atena"], ["O mistério", "persefone"], ["A postura", "hera"]]],
  ["Escolha um objeto do meu altar.", [["O espelho de cobre", "afrodite"], ["O arco de prata", "artemis"], ["O pão ainda quente", "demeter"], ["A coroa", "hera"]]],
  ["O que você quer deste ano?", [["Paz", "hestia"], ["Conquista", "atena"], ["Uma aliança verdadeira", "hera"], ["Prazer sem pedir desculpa", "afrodite"]]],
  ["Quando ninguém vê, você...", [["corre, some, respira", "artemis"], ["planta, cozinha, cria", "demeter"], ["conversa com seus sonhos", "persefone"], ["arruma tudo e fica em paz", "hestia"]]]
];
