/* EDITE AQUI: cronograma, links e flashcards. */
const LINKS = [
  { nome: "Guia do Scrum (PT-BR)", url: "https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-PortugueseBR-3.0.pdf" },
  { nome: "Guia do Scrum (inglês)", url: "https://scrumguides.org/scrum-guide.html" },
  { nome: "EBM Guide", url: "https://www.scrum.org/ebm" },
  { nome: "Product Owner Open", url: "https://www.scrum.org/open-assessments/product-owner-open" },
  { nome: "Scrum Open", url: "https://www.scrum.org/open-assessments/scrum-open" }
];

/* id não pode repetir; o progresso é salvo por ele. */
const SEMANAS = [
  { titulo: "Semana 1 · Fundamentos do Guia do Scrum", dias: [
    { id: "s1d1", titulo: "O que é Scrum", objetivo: "Empirismo, pensamento Lean, pilares e valores.", min: 30 },
    { id: "s1d2", titulo: "Scrum Team", objetivo: "Responsabilidades de Developers, Product Owner e Scrum Master.", min: 35 },
    { id: "s1d3", titulo: "Eventos do Scrum", objetivo: "Propósito, participantes e timebox de cada evento.", min: 40 },
    { id: "s1d4", titulo: "Artefatos e compromissos", objetivo: "Product Goal, Sprint Goal e Definition of Done.", min: 40 },
    { id: "s1d5", titulo: "Revisão da semana 1", objetivo: "Fazer o Scrum Open e anotar os erros.", min: 45 }
  ]},
  { titulo: "Semana 2 · Product Owner e EBM", dias: [
    { id: "s2d1", titulo: "Valor e responsabilidade do PO", objetivo: "O que o PO pode delegar e o que continua sendo dele.", min: 35 },
    { id: "s2d2", titulo: "Gestão do Product Backlog", objetivo: "Ordenação, refinamento e transparência.", min: 40 },
    { id: "s2d3", titulo: "Visão, stakeholders e previsão", objetivo: "Product Goal, feedback na Review, burndown e releases.", min: 40 },
    { id: "s2d4", titulo: "Evidence-Based Management", objetivo: "As 4 áreas de valor: CV, UV, T2M e A2I.", min: 45 },
    { id: "s2d5", titulo: "Revisão da semana 2", objetivo: "Fazer o Product Owner Open e anotar os erros.", min: 45 }
  ]},
  { titulo: "Semana 3 · Ritmo de prova e revisão", dias: [
    { id: "s3d1", titulo: "Guia em inglês", objetivo: "Reler o Guia em inglês e marcar os termos.", min: 45 },
    { id: "s3d2", titulo: "Pegadinhas", objetivo: "Quiz completo e revisão do caderno de erros.", min: 40 },
    { id: "s3d3", titulo: "Treino de velocidade", objetivo: "Open Assessments com menos de 45 segundos por questão.", min: 30 },
    { id: "s3d4", titulo: "Pontos fracos", objetivo: "Estudar só o que está em 'Preciso revisar'.", min: 40 },
    { id: "s3d5", titulo: "Ensaio final", objetivo: "Os dois Open Assessments seguidos e descanso.", min: 45 }
  ]}
];

/* Questões originais, no estilo da prova (não são da prova oficial).
   certas = posições das alternativas corretas, começando em 0. */
const QUESTOES = [
  { p: "Quem é responsável por ordenar o Product Backlog de forma efetiva?", en: "Who is accountable for effectively ordering the Product Backlog?",
    ops: ["Product Owner","Scrum Master","Developers","Stakeholders"], ops_en: ["Product Owner","Scrum Master","Developers","Stakeholders"], certas: [0],
    porque: "A ordenação faz parte da gestão do Product Backlog, responsabilidade do PO. Ele pode delegar o trabalho, mas continua responsável." },
  { p: "O Product Owner pode ser um comitê.", en: "The Product Owner can be a committee.",
    ops: ["Verdadeiro","Falso"], ops_en: ["True","False"], certas: [1],
    porque: "O Guia diz que o PO é uma pessoa, não um comitê. Ele pode representar as necessidades de muitos stakeholders." },
  { p: "Quem tem autoridade para cancelar uma Sprint?", en: "Who has the authority to cancel a Sprint?",
    ops: ["Developers","Scrum Master","Product Owner","O gerente do projeto"], ops_en: ["Developers","Scrum Master","Product Owner","The project manager"], certas: [2],
    porque: "Somente o PO. A Sprint pode ser cancelada se a Sprint Goal se tornar obsoleta." },
  { p: "Quem dimensiona os itens do Product Backlog?", en: "Who is responsible for sizing Product Backlog items?",
    ops: ["Product Owner","Os Developers que farão o trabalho","Scrum Master","Um arquiteto externo"], ops_en: ["Product Owner","The Developers who will do the work","Scrum Master","An external architect"], certas: [1],
    porque: "Os Developers que farão o trabalho dimensionam. O PO pode ajudar a entender e a fazer escolhas." },
  { p: "Qual é o compromisso do Product Backlog?", en: "What is the commitment for the Product Backlog?",
    ops: ["Sprint Goal","Definition of Done","Product Goal","Plano de release"], ops_en: ["Sprint Goal","Definition of Done","Product Goal","Release plan"], certas: [2],
    porque: "Product Backlog: Product Goal. Sprint Backlog: Sprint Goal. Incremento: Definition of Done." },
  { p: "Um item não atende à Definition of Done no fim da Sprint. O que acontece?", en: "An item does not meet the Definition of Done at the end of the Sprint. What happens?",
    ops: ["É apresentado na Review como quase pronto","Volta ao Product Backlog para consideração futura","A Sprint é estendida","O PO decide liberar assim mesmo"], ops_en: ["It is shown at the Review as almost done","It returns to the Product Backlog for future consideration","The Sprint is extended","The PO decides to release it anyway"], certas: [1],
    porque: "Sem Definition of Done não há Incremento: o item não pode ser liberado nem apresentado na Review." },
  { p: "Um Incremento só pode ser liberado depois da Sprint Review.", en: "An Increment may only be released after the Sprint Review.",
    ops: ["Verdadeiro","Falso"], ops_en: ["True","False"], certas: [1],
    porque: "Um Incremento pode ser entregue antes do fim da Sprint. A Review não é um portão para liberar valor." },
  { p: "Quando a Sprint Goal é criada?", en: "When is the Sprint Goal created?",
    ops: ["Antes da Sprint Planning, só pelo PO","Durante a Sprint Planning, pelo Scrum Team","Na primeira Daily Scrum","Na Sprint Review anterior"], ops_en: ["Before Sprint Planning, by the PO alone","During Sprint Planning, by the Scrum Team","At the first Daily Scrum","At the previous Sprint Review"], certas: [1],
    porque: "O Scrum Team todo colabora para definir a Sprint Goal, que é finalizada antes de a Sprint Planning terminar." },
  { p: "Quais itens o PO é responsável por garantir? (marque 2)", en: "Which are Product Owner accountabilities? (choose 2)",
    ops: ["Comunicar explicitamente a Product Goal","Planejar o trabalho diário dos Developers","Garantir que o Product Backlog seja transparente e compreendido","Remover impedimentos do Scrum Team"], ops_en: ["Explicitly communicating the Product Goal","Planning the Developers' daily work","Ensuring the Product Backlog is transparent and understood","Removing the Scrum Team's impediments"], certas: [0,2],
    porque: "O plano diário é dos Developers. Causar a remoção de impedimentos cabe ao Scrum Master." },
  { p: "Três Scrum Teams trabalham no mesmo produto. Quantos Product Backlogs e Product Owners deve haver?", en: "Three Scrum Teams work on the same product. How many Product Backlogs and Product Owners should there be?",
    ops: ["3 backlogs e 3 POs","1 backlog e 1 PO","1 backlog e 3 POs","3 backlogs e 1 PO"], ops_en: ["3 backlogs and 3 POs","1 backlog and 1 PO","1 backlog and 3 POs","3 backlogs and 1 PO"], certas: [1],
    porque: "Times do mesmo produto compartilham Product Goal, Product Backlog e Product Owner." },
  { p: "Qual é o timebox máximo da Sprint Review em uma Sprint de um mês?", en: "What is the maximum timebox of the Sprint Review for a one-month Sprint?",
    ops: ["2 horas","3 horas","4 horas","8 horas"], ops_en: ["2 hours","3 hours","4 hours","8 hours"], certas: [2],
    porque: "Planning: 8h. Review: 4h. Retrospective: 3h. Daily: 15 min." },
  { p: "O PO é obrigado a participar da Daily Scrum.", en: "The Product Owner is required to attend the Daily Scrum.",
    ops: ["Verdadeiro","Falso"], ops_en: ["True","False"], certas: [1],
    porque: "A Daily é dos Developers. O PO só participa como Developer se estiver trabalhando em itens da Sprint Backlog." },
  { p: "No meio da Sprint, os Developers percebem que há mais trabalho do que o previsto. O que fazer?", en: "Mid-Sprint, the Developers find there is more work than expected. What should happen?",
    ops: ["Reduzir a qualidade","Estender a Sprint","Renegociar o escopo com o PO sem afetar a Sprint Goal","Cancelar a Sprint"], ops_en: ["Lower quality","Extend the Sprint","Renegotiate scope with the PO without affecting the Sprint Goal","Cancel the Sprint"], certas: [2],
    porque: "O escopo pode ser renegociado com o PO. A qualidade não diminui e a Sprint Goal não é colocada em risco." },
  { p: "Qual área de valor da EBM mede o valor que ainda poderia ser entregue?", en: "Which EBM Key Value Area measures the value that could still be delivered?",
    ops: ["Current Value","Unrealized Value","Time-to-Market","Ability to Innovate"], ops_en: ["Current Value","Unrealized Value","Time-to-Market","Ability to Innovate"], certas: [1],
    porque: "Unrealized Value é a lacuna entre o que as pessoas desejam e o que vivem hoje. (Fonte: EBM Guide)", fonte: "EBM" },
  { p: "Qual é a melhor forma de medir o sucesso de um Product Owner?", en: "What is the best way to measure a Product Owner's success?",
    ops: ["Quantidade de funcionalidades entregues","Velocity do time","O valor que o produto entrega","Cumprimento do plano original"], ops_en: ["Number of features delivered","The team's velocity","The value the product delivers","Following the original plan"], certas: [2],
    porque: "O PO é responsável por maximizar o valor do produto. Volume de entrega não é o mesmo que valor." }
];
