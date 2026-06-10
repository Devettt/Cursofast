import { Course } from "./types";

export const VINTAGE_COURSES: Course[] = [
  {
    id: "tipografia-impressao",
    title: "Arte da Tipografia & Impressão Manual",
    description: "Desvende as técnicas ancestrais da fundição de tipos móveis, composição de clichês físicos e prensas do século XIX.",
    longDescription: "Este curso prático revive as técnicas clássicas que revolucionaram a transmissão do conhecimento humano. Dos primeiros rascunhos de ligas metálicas com chumbo e antimônio ao uso correto de rolos entintadores manuais, você aprenderá a criar pôsteres, panfletos, e livros artesanais usando prensas mecânicas históricas. Ideal para tipógrafos, designers, artistas de fanzines e entusiastas do design tátil brasileiro.",
    price: 149.90,
    duration: 24,
    difficulty: "Iniciante",
    category: "Belas Artes & Ofícios",
    accentColor: "#5b6245",
    instructor: {
      name: "Mestre Lourenço Guttemberg",
      title: "Tipógrafo Sênior & Historiador Gráfico",
      bio: "Com mais de 43 anos de experiência em oficinas de tipografia analógica rústicas no interior de Minas Gerais, Lourenço preserva duas prensas de alavanca originais de 1892 e dedica-se à transmissão de saberes gráficos tradicionais.",
      avatar: "👴"
    },
    modules: [
      {
        id: "m1-tipo",
        title: "Módulo I: Anatomia dos Tipos Móveis",
        lessons: [
          {
            id: "l-origem-imp",
            title: "1. Origem Histórica: De Gutenberg às Oficinas Brasileiras do Século XIX",
            duration: "45 min",
            content: `A imprensa não nasceu digital. Para compreender a força visual de uma letra, é preciso tocá-la. Gutenberg, por volta de 1440, uniu três inovações cruciais: a liga de metal fundido (chumbo, estanho e antimônio), o molde de matrizes ajustável e a tinta espessa com óleo de linhaça.

No Brasil Imperial, a tipografia chegou formalmente em 1808 com a Imprensa Régia. Os caixotes de tipos continham milhares de pequenos fragmentos metálicos esculpidos ao contrário. 

**Componentes Principais de um Tipo Móvel:**
*   **Olho (Face):** A área superior em relevo que recebe a tinta e pressiona o papel.
*   **Ombro:** O espaço de apoio plano abaixo do olho.
*   **Assinatura (Corpo):** O tamanho total da peça de metal (medido em pontos didot ou picas).
*   **Garganta ou Entalhe:** Ajuda o compositor a orientar a peça na caixa sem precisar olhar para o olho invertido.

Ao tocar em tipos desgastados, você sente a história de textos que circularam há séculos. A beleza está na imperfeição física do metal que bate no papel de algodão.`,
            quiz: {
              question: "Qual liga metálica clássica impedia que o tipo se deformasse sob o impacto contínuo da prensa?",
              options: [
                "Liga de chumbo purificado, estanho de laminação e antimônio.",
                "Cobre refinado com liga de alumínio moderno.",
                "Aço carbono forjado sob moldagem por indução elétrica."
              ],
              correctAnswer: 0,
              explanation: "O antimônio possui a incrível propriedade de expandir ligeiramente ao resfriar, preenchendo todos os meandros do molde de fundição e garantindo a rigidez do olho do tipo."
            }
          },
          {
            id: "l-class-tipo",
            title: "2. Classificações Tipográficas: Serifas, Góticas e Caixas de Tipos",
            duration: "55 min",
            content: `Nas antigas oficinas, a arrumação física das gavetas de madeira (conhecidas como 'caixas de tipos') define a origem dos termos 'Caixa Alta' (Uppercase) para letras maiúsculas e 'Caixa Baixa' (Lowercase) para minúsculas. As maiúsculas, menos usadas, ficavam guardadas nas divisões superiores da gaveta de madeira, enquanto as minúsculas, de uso frequente, eram armazenadas no plano inferior, de fácil alcance.

**As Famílias Clássicas:**
1.  **Góticas (Blackletter):** Espessas, angulares, imitando a escrita monástica medieval. Usadas em diplomas imperiais e cabeçalhos de jornais antigos.
2.  **Romanas Antigas (Serifadas Venezianas):** Inspiradas nas inscrições de monumentos romanos. Apresentam um contraste suave entre traços grossos e finos e possuem serifas oblíquas.
3.  **Transicionais e Modernas (ex: Bodoni):** Forte contraste geométrico, serifas retas e horizontais. Refletem o rigor cartesiano do Iluminismo europeu.

A gaveta tipográfica obedece a um esquema de distribuição chamado 'Lay' ou 'Esquema de Caixa', onde as letras de maior frequência na língua portuguesa (como as vogais 'A', 'E' e a consoante 'S') ocupavam os casulos maiores e mais centrais.`
          }
        ]
      },
      {
        id: "m2-tipo",
        title: "Módulo II: Composição e Impressão na Prensa de Alavanca",
        lessons: [
          {
            id: "l-comp-componedor",
            title: "3. O Uso do Componedor Metálico e a Distribuição de Espaços",
            duration: "60 min",
            content: `A composição tipográfica exige paciência cirúrgica. Com o componedor (uma régua metálica ajustável com uma trava) na mão esquerda e os dedos finos da mão direita, o tipógrafo retira caractere por caractere da caixa de tipos e os posiciona virados de cabeça para baixo, da esquerda para a direita.

**A Regra de Ouro dos Espaços Físicos:**
Entre cada palavra, inserimos pequenas lâminas de metal que não atingem a altura de impressão (não recebem tinta). Chamamos essas peças de 'quadradins', 'meios-quadradins' ou simplesmente espaçadores de latão/chumbo. 

**Como Justificar o Texto Manualmente:**
Se uma linha de texto está quase cheia, mas sobra um espaço no final da régua, você não aperta as letras. Em vez disso, distribui espaçadores ligeiramente mais largos entre as palavras já compostas, até que a linha fique perfeitamente firme. Se a linha ficar solta, todas as letras cairão como dominós quando você transferir o bloco para a 'rama de fixação'!'

Sinta o peso do metal. Uma única página de romance clássico podia exigir a montagem de mais de 3.000 tipos individuais compostos manualmente em cerca de 4 horas de concentração silenciosa.`
          },
          {
            id: "l-ajuste-entintagem",
            title: "4. Registro de Impressão, Entintagem manual e Pressão Controlada",
            duration: "50 min",
            content: `Com o bloco de tipografia travado firmemente na chama (rama) por meio de cunhas de madeira ou ferro chamadas 'selos', levamos o conjunto para a mesa da prensa.

**O ritual da entintagem:**
A tinta tipográfica tradicional é extremamente viscosa, quase como um piche brilhante. Espalhamos uma gota sobre um mármore liso usando uma espátula, e passamos o rolo de borracha ou gelatina em movimentos cruzados até produzir um sussurro característico do rolo 'conversando' com a tinta. 
*Se fizer muito barulho, há tinta demais. Se estiver silencioso e seco, há pouca.*

**O Papel e o Casamento com a Pressão:**
Mecanismos analógicos imprimem melhor em papéis úmidos ou porosos (algodão de alta gramatura). Colocamos o papel no 'tímpano' da prensa, rebaixamos a tampa protetora para evitar manchas fora de registro e puxamos a alavanca de ferro clássica. A pressão uniforme transfere a tinta de modo que o relevo fique ligeiramente afundado no papel — o charmoso e desejado 'deboss' ou 'letterpress look' que os sistemas de impressão eletrônica tentam emular sem sucesso.`
          }
        ]
      }
    ]
  },
  {
    id: "encadernacao-restauro",
    title: "Oficina de Encadernação & Restauro de Papel",
    description: "Preserve a memória escrita. Aprenda a costura manual clássica de cadernos e a química reversível do restauro de documentos históricos.",
    longDescription: "Livros são objetos arqueológicos carregados de alma. Neste treinamento profundo, você aprenderá as tradicionais costuras expostas (como a secular encadernação de costura copta e a costura artística japonesa) e técnicas de higienização de páginas amareladas, remoção física de fungos e reparação de rasgos usando o lendário papel japonês 'Washi' e colas neutras de amido de trigo, completamente reversíveis.",
    price: 199.00,
    duration: 30,
    difficulty: "Intermediário",
    category: "Restauração & Encadernação",
    accentColor: "#a39268",
    instructor: {
      name: "Professora Clara Velasco",
      title: "Conservadora de Acervos Raros & Encadernadora",
      bio: "Clara trabalhou no restauro de atas cartoriais do século XVIII na Biblioteca Nacional. Hoje, mantém seu próprio ateliê focado em reviver costuras históricas manuais e no rejuvenescimento de bíblias e diários sentimentais antigos.",
      avatar: "👩‍🏫"
    },
    modules: [
      {
        id: "m1-enca",
        title: "Módulo I: A Estrutura Física do Caderno",
        lessons: [
          {
            id: "l-anat-livro",
            title: "1. Anatomia do Livro e Direção de Fibra das Folhas",
            duration: "40 min",
            content: `Antes de perfurar as primeiras folhas, precisamos entender a estrutura tridimensional do livro e as leis físicas ocultas do papel.

**Partes Cruciais de um Livro Encadernado:**
*   **Miolo:** O conjunto de páginas que formam o conteúdo.
*   **Cadernos (Fascículos):** Grupos de folhas dobradas juntas que serão costuradas.
*   **Lombada:** A espinha do livro que une as dobras dos cadernos.
*   **Cabeceado:** Cordão ornamental de tecido nas extremidades da lombada para proteção.
*   **Guarda:** O papel de junção colado na capa de papelão cinza (esperança ou roller) que ancora o miolo.

**A Direção de Fibra (Regra Absoluta do Encadernador):**
O papel industrial possui fibras de celulose alinhadas na direção da esteira fabril. Para dobrar e abrir as folhas suavemente sem criar rugas e tensões, a fibra do papel deve estar **sempre paralela à lombada** do livro. 
*Como testar a fibra:* Dobre suavemente uma folha em dois sentidos. O sentido que oferecer menor resistência física e não deixar rugas ou quebras na dobra indica a direção exata das fibras de celulose. Se você errar a direção na colagem da guarda, o livro se curvará sozinho como uma folha seca sob o vento.`
          },
          {
            id: "l-costura-japonesa",
            title: "2. Prática da Costura Japonesa (Yotsume Toji)",
            duration: "65 min",
            content: `A costura japonesa é um método clássico e elegante de encadernação de folhas soltas. Trata-se de uma costura externa e exposta que requer apenas uma agulha de ponta arredondada, linha de linho encerada e um furador manual (agulhão).

**Passo a Passo Clássico de 4 Furos (Yotsume Toji):**
1.  **Prensa e Furos:** Pressione as folhas soltas juntas e faça quatro furos paralelos à margem de entrada (cerca de 1cm de distância da borda traseira). As distâncias entre os furos devem ser esteticamente simétricas.
2.  **Enceramento da Linha:** Passe a linha de algodão crú ou puro linho por uma barra de cera de abelha natural. Isso reduz o atrito, impede nós indesejados e impermeabiliza as fibras do fio contra umidade de gavetas.
3.  **O Trajeto da Agulha:** A costura envolve a borda das folhas. Entramos pelo orifício central escondendo o nó, damos a volta na base lateral exterior, e tecemos em espiral entre os furos adjacentes.
4.  **Tensão Correta:** O aperto deve ser firme para manter as folhas imóveis, mas maleável o suficiente para não deformar o papelão das capinhas externas. É um exercício meditativo de tensão constante e simetria de nós.`
          }
        ]
      },
      {
        id: "m2-enca",
        title: "Módulo II: Princípios de Restauro de Documentos",
        lessons: [
          {
            id: "l-cola-reversivel",
            title: "3. Química dos Adesivos de Restauro e Colas de Amido Neutras",
            duration: "55 min",
            content: `No restauro ético e profissional de documentos raros, imperam duas leis imutáveis: **A Reversibilidade** e **A Estabilidade Química**. Significa que qualquer material que você aplique a uma folha histórica deve poder ser removido em 100 anos com água morna, sem agredir as celuloses originais.

**Por que colas comuns de colégio são o terror da história?**
Colas brancas de PVA escolares acidificam com o passar das décadas, amarelando os papéis e tornando-os quebradiços até que se esfarelem com o toque. Além disso, não são reversíveis.

**O Preparo da Cola de Amido de Trigo (Jin Shofu):**
Este adesivo natural é usado há séculos por restauradores do oriente e ocidente:
*   Cozinha-se amido de trigo de altíssima pureza com água destilada, mexendo constantemente em banho-maria até obter uma pasta translúcida e pegajosa.
*   Esta cola é livre de ácidos, flexível quando seca e totalmente reversível com hidratação local controlada. É ideal para consertar rasgos usando tiras de Papel Washi Japonês (feito com fibras longas de amoreira 'Kozo'), que se funde quimicamente com as fibras do documento rasgado sem criar calosidades.`
          }
        ]
      }
    ]
  },
  {
    id: "botanica-aquarela",
    title: "Herbário Ilustrado: Desenho & Aquarela Botânica",
    description: "Explore o olhar minucioso dos naturalistas do império. Aprenda a prensagem de espécimes florais reais e técnicas de nanquim e pigmentos vegetais.",
    longDescription: "Viaje no tempo até as grandes expedições científicas do século XIX. Este curso ensina a observar as estruturas de folhas tropicais, pétalas, ramos e sementes. Você aprenderá como montar sua prensa de campo rústica com madeiras e tiras de couro, como desidratar plantas preservando seus formatos originais, e a aplicar as técnicas de luz e sombra com caneta bico de pena e aquarela translúcida em papéis rugosos.",
    price: 125.00,
    duration: 18,
    difficulty: "Iniciante",
    category: "Belas Artes & Ofícios",
    accentColor: "#bfac69",
    instructor: {
      name: "Ilustradora Teresa de Bourbon",
      title: "Ilustradora Científica & Arte-Educadora",
      bio: "Teresa dedica sua vida a catalogar flores e líquens ameaçados das bacias ecológicas do sudeste. Especialista em mídias de pintura históricas, desenvolve pigmentos artesanais extraídos de solos locais e cascas de árvores.",
      avatar: "🎨"
    },
    modules: [
      {
        id: "m1-bot",
        title: "Módulo I: Oficina da Prensa de Campo e Preservação de Plantas",
        lessons: [
          {
            id: "l-prensa-botanica",
            title: "1. Como Criar uma Prensa de Campo e Secar Folhas sem Mofo",
            duration: "50 min",
            content: `Colher plantas para estudos artísticos (ou herbários) exige respeito ecológico e precisão técnica. Uma coleta mal feita apodrece em poucos dias por ação bacteriana.

**Construindo sua Prensa Rústica:**
*   Duas chapas de madeira tratada com furos ou ripas para ventilação natural.
*   Duas tiras de couro ou cintos de lona resistentes para aplicar pressão manual constante.
*   Sanduíche de secagem: Papelão ondulado (para fluxo de ar nas canaletas), papel mata-borrão ou jornal limpo (sem tintas de chumbo pesadas) e o espécime arrumado com as pétalas bem abertas.

**O Processo de Desidratação:**
As plantas devem ir para a prensa assim que coletadas. Troque os jornais internos diariamente nas primeiras 48 horas. Isso retira o suco celular e a água livre da planta antes que fungos oportunistas se proliferem e criem manchas escuras e negras na celulose das folhas tropicais.`
          },
          {
            id: "l-desenho-nanquim",
            title: "2. O Estudo a Lápis e Contornos em Caneta Nanquim de Pena",
            duration: "60 min",
            content: `Antes de pintar com cor, o mestre botânico desenha a estrutura óssea da planta. Estudamos a simetria das nervuras de folhas (peninérvias, palminérvias) e a disposição das gemas nos caules.

**Técnicas de Bico de Pena Clássicas:**
Esqueça as canetas esferográficas modernas de plástico. O nanquim clássico é insolúvel e à base de carvão finíssimo. Usamos penas de metal e cabo de madeira que respondem de forma elástica à força do braço:
1.  **Hachuras Cruzadas:** Para criar o sombreado das partes côncavas da espécime.
2.  **Pontilhismo de Densidade:** Pequenos pontos concentrados nas bases das folhas criam volumes anatômicos hiper-realistas característicos dos livros de ciência vitorianos.`
          }
        ]
      }
    ]
  }
];
