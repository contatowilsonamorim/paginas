/* Atendimento · Wilson Amorim
   Catálogo de serviços avulsos, etapas e briefings.
   Este arquivo é a fonte única: o site, o link do cliente e o painel leem daqui.
   Para mudar um texto, uma pergunta ou uma etapa, mude só aqui. */
(function (g) {
  'use strict';

  /* ---------- Etapas ---------- */
  var ETAPAS = {
    orcamento:     { nome: 'Orçamento', cliente: 'Recebemos o seu pedido. Sua proposta está sendo preparada.', acao: null,
                     zap: 'Olá, {nome}! Recebi o seu pedido de orçamento. Vou preparar a sua proposta e te aviso por aqui. Acompanhe tudo neste link: {link}' },
    proposta:      { nome: 'Orçamento', cliente: 'Seu orçamento está pronto. Confira e aprove para começarmos.', acao: 'Ver e aprovar orçamento',
                     zap: 'Olá, {nome}! Seu orçamento está pronto. É só abrir, conferir e aprovar por aqui: {link}' },
    os:            { nome: 'Ordem de serviço', cliente: 'Proposta aprovada. Agora confirme os dados para a ordem de serviço.', acao: 'Preencher dados',
                     zap: 'Proposta aprovada, {nome}! O primeiro passo é a ordem de serviço. Confirme seus dados aqui (leva 2 minutos): {link}' },
    pagamento:     { nome: 'Pagamento', cliente: 'Dados recebidos. Falta o pagamento da entrada para iniciarmos.', acao: 'Ver pagamento',
                     zap: 'Tudo certo com a ordem de serviço, {nome}. Os dados para pagamento (PIX com QR Code) estão aqui: {link}' },
    briefing:      { nome: 'Briefing', cliente: 'Pagamento confirmado. Agora preencha o briefing pelo celular, no seu tempo.', acao: 'Preencher briefing',
                     zap: 'Pagamento confirmado, obrigado! Agora é o briefing: prático, pelo celular, e salva a cada etapa. Começa aqui: {link}' },
    producao:      { nome: 'Produção', cliente: 'Briefing recebido. Seu projeto está em produção.', acao: null,
                     zap: 'Recebi o seu briefing, {nome}. Seu projeto entrou em produção. Te aviso a cada etapa: {link}' },
    apresentacao:  { nome: 'Apresentação', cliente: 'Seu projeto está pronto para ser apresentado.', acao: null,
                     zap: 'Seu projeto está pronto para a apresentação, {nome}! Vamos combinar o melhor horário? Detalhes aqui: {link}' },
    entrega:       { nome: 'Entrega', cliente: 'Seus arquivos estão prontos para download.', acao: 'Baixar arquivos',
                     zap: 'Seus arquivos finais estão prontos, {nome}! Baixe tudo por aqui. Ficam disponíveis até {ate}: {link}' },
    finalizado:    { nome: 'Finalizado', cliente: 'Projeto finalizado. Obrigado pela confiança.', acao: null,
                     zap: 'Projeto finalizado, {nome}. Obrigado pela confiança! Que Deus abençoe ricamente cada um dos seus projetos. Conte sempre conosco.' },

    /* Registro de marca */
    viabilidade:   { nome: 'Pesquisa de viabilidade', cliente: 'A advogada está verificando se a marca está livre para registro.', acao: null,
                     zap: 'Olá, {nome}! Iniciamos a pesquisa de viabilidade da sua marca. Acompanhe por aqui: {link}' },
    titular:       { nome: 'Dados do titular', cliente: 'Preencha os dados do titular para a procuração.', acao: 'Preencher dados',
                     zap: 'Para a procuração do registro, preciso dos dados do titular da marca. Preencha aqui: {link}' },
    gru1:          { nome: 'Taxa inicial do INPI', cliente: 'A taxa oficial do INPI (GRU) está disponível para pagamento.', acao: 'Ver GRU',
                     zap: 'A GRU do INPI (taxa oficial do pedido) já está disponível. Atenção: é paga ao INPI, não à agência. Está aqui: {link}' },
    procuracao:    { nome: 'Procuração', cliente: 'Enviamos a procuração pelo WhatsApp para você assinar.', acao: 'Ver procuração',
                     zap: 'A procuração para o registro da sua marca está pronta, {nome}. Assine e me devolva por aqui. Acompanhe o processo: {link}' },
    protocolo:     { nome: 'Protocolo no INPI', cliente: 'Pedido protocolado no INPI.', acao: null,
                     zap: 'Seu pedido de registro foi protocolado no INPI! O número do processo está aqui: {link}' },
    acompanhamento:{ nome: 'Acompanhamento', cliente: 'O processo está em análise no INPI. Acompanhamos tudo para você.', acao: null,
                     zap: 'Atualização do seu registro de marca: {link}' },
    gru2:          { nome: 'Taxa final do INPI', cliente: 'Marca deferida! Falta a taxa final do INPI para o certificado.', acao: 'Ver GRU',
                     zap: 'Boa notícia, {nome}: sua marca foi deferida! Falta a taxa final do INPI. A GRU está aqui: {link}' },
    certificado:   { nome: 'Certificado', cliente: 'Marca registrada. Seu certificado está disponível.', acao: 'Baixar certificado',
                     zap: 'Sua marca está registrada, {nome}! O certificado está disponível aqui: {link}' }
  };

  var FLUXO = ['orcamento', 'proposta', 'os', 'pagamento', 'briefing', 'producao', 'apresentacao', 'entrega', 'finalizado'];
  var FLUXO_REGISTRO = ['proposta', 'os', 'pagamento', 'viabilidade', 'gru1', 'procuracao', 'protocolo', 'acompanhamento', 'gru2', 'certificado'];

  /* ---------- Blocos reaproveitados ---------- */
  var ESTILO = ['Moderno', 'Minimalista', 'Clássico', 'Elegante / premium', 'Tecnológico', 'Acolhedor / humano', 'Ousado / impactante', 'Artesanal', 'Ainda não sei'];
  function refs(extra) {
    return { secao: 'Referências e arquivos', ajuda: 'Tudo aqui é opcional, mas ajuda muito a acertar de primeira.', perguntas: [
      { id: 'refs_gosto', t: 'Referências que você gosta', a: 'Links de sites, perfis ou marcas, mesmo que de outro segmento. Conte o que chamou a sua atenção.', tipo: 'area' },
      { id: 'refs_evitar', t: 'O que você NÃO quer de jeito nenhum?', a: 'Cores, estilos, palavras, elementos.', tipo: 'area' },
      { id: 'arquivos', t: 'Anexar arquivos', a: (extra || 'Logo, fotos, referências, textos.') + ' Até 10 MB por arquivo.', tipo: 'arquivo' },
      { id: 'obs', t: 'Algo mais que devemos saber?', tipo: 'area' }
    ] };
  }

  /* ---------- Serviços ---------- */
  var SERVICOS = [
    {
      id: 'diagnostico', nome: 'Diagnóstico Saúde da Comunicação', grupo: 'Estratégia',
      resumo: 'Raio-x da comunicação da sua empresa em 5 frentes, com as 3 prioridades para agir primeiro.',
      inclui: ['Análise de marca, materiais, apresentações, comunicação interna e ambientes', 'Relatório objetivo com prioridades', 'Reunião de devolutiva'],
      etapas: FLUXO,
      briefing: [
        { secao: 'Sua empresa', perguntas: [
          { id: 'empresa_oque', t: 'O que a empresa faz, em poucas palavras?', tipo: 'area', req: true },
          { id: 'empresa_tempo', t: 'Há quanto tempo existe?', tipo: 'texto', ph: 'Ex.: 8 anos' },
          { id: 'empresa_colab', t: 'Quantas pessoas trabalham nela?', tipo: 'texto' },
          { id: 'empresa_lider', t: 'Quem é a cara da empresa hoje?', a: 'O dono, um sócio, ninguém…', tipo: 'texto' }
        ] },
        { secao: 'Como está hoje', ajuda: 'Responda com sinceridade: não existe resposta errada.', perguntas: [
          { id: 'dor', t: 'O que mais te incomoda na comunicação da empresa?', tipo: 'area', req: true },
          { id: 'frentes', t: 'Onde você sente que a casa está desarrumada?', tipo: 'check',
            op: ['Marca', 'Materiais impressos e digitais', 'Apresentação institucional ou comercial', 'Comunicação interna / endomarketing', 'Ambientes (fachada, recepção, salas)', 'Redes sociais', 'Site', 'Posicionamento do líder'] },
          { id: 'percepcao', t: 'Como você quer que a empresa seja vista daqui a 1 ano?', tipo: 'area' },
          { id: 'materiais', t: 'Envie o que vocês usam hoje', a: 'Logo, apresentação, cartão, fotos da fachada, prints de redes.', tipo: 'arquivo' },
          { id: 'links', t: 'Site e redes sociais', tipo: 'area', ph: 'Cole os links aqui' }
        ] }
      ]
    },
    {
      id: 'branding', nome: 'Arquitetura de Branding', grupo: 'Estratégia',
      resumo: 'A estrutura completa da marca pessoal ou empresarial: propósito, posicionamento, tom de voz e conteúdo.',
      inclui: ['Propósito, posicionamento e diferenciais', 'Público, mapa da empatia e arquétipos', 'Tom de voz, identidade verbal e manifesto', 'Linhas de conteúdo'],
      etapas: FLUXO,
      briefing: [
        { secao: 'Quem é você', ajuda: 'Antes da marca, a pessoa. Responda como se estivesse conversando.', perguntas: [
          { id: 'nome_prof', t: 'Como deseja ser chamado profissionalmente?', tipo: 'texto', req: true },
          { id: 'area', t: 'Sua profissão ou área de atuação', tipo: 'texto', req: true, ph: 'Ex.: médico do esporte, arquiteta, advogado' },
          { id: 'cidade', t: 'Cidade onde atua', tipo: 'texto' },
          { id: 'tempo', t: 'Há quanto tempo atua?', tipo: 'texto' },
          { id: 'porque', t: 'Por que você escolheu essa profissão?', tipo: 'area' },
          { id: 'historia', t: 'Conte brevemente a sua história profissional', a: 'Momentos marcantes, dificuldades, conquistas, algum caso que mudou sua forma de trabalhar.', tipo: 'area', req: true },
          { id: 'lembrado', t: 'Como você gostaria de ser lembrado pelos seus clientes?', tipo: 'area' }
        ] },
        { secao: 'Propósito e crenças', ajuda: 'Propósito é a razão maior de a sua marca existir: não o que você faz, mas por que faz.', perguntas: [
          { id: 'existo', t: 'Eu existo profissionalmente para…', tipo: 'area', req: true },
          { id: 'combate', t: 'O problema que eu mais desejo combater é…', tipo: 'area' },
          { id: 'acredito', t: 'Eu acredito que… (sua filosofia de trabalho)', tipo: 'area' },
          { id: 'mercado_erra', t: 'Onde o seu mercado erra, na sua opinião?', tipo: 'area' },
          { id: 'inimigos', t: 'Contra o que a sua marca luta?', a: 'Toda marca forte combate algo.', tipo: 'check',
            op: ['Promessas falsas', 'Soluções milagrosas', 'Atendimento superficial', 'Falta de prevenção', 'Cultura do imediatismo', 'Preço acima de qualidade', 'Falta de ética', 'Outro'] }
        ] },
        { secao: 'Posicionamento', perguntas: [
          { id: 'eu_sou', t: 'Eu sou o profissional que…', tipo: 'area', req: true },
          { id: 'nao_sou', t: 'Eu NÃO sou o profissional que…', tipo: 'area' },
          { id: 'reconhecido', t: 'Quero ser reconhecido como…', tipo: 'texto' },
          { id: 'promessa', t: 'Minha principal promessa é…', tipo: 'area' },
          { id: 'diferenciais', t: 'O que você faz diferente? O que seus clientes mais elogiam?', a: 'Método próprio, abordagem, resultados, provas de autoridade.', tipo: 'area', req: true }
        ] },
        { secao: 'Cliente ideal', ajuda: 'Nem todo cliente é o cliente certo para a sua marca.', perguntas: [
          { id: 'perfil', t: 'Quem é o seu cliente ideal?', a: 'Idade, profissão, estilo de vida, classe social.', tipo: 'area', req: true },
          { id: 'dores', t: 'Quais são as dores, desejos e medos dele?', tipo: 'area' },
          { id: 'tentou', t: 'O que ele já tentou antes de chegar até você?', tipo: 'area' },
          { id: 'confia', t: 'O que faz esse cliente confiar em um profissional?', tipo: 'area' },
          { id: 'consome', t: 'Que tipo de conteúdo ele consome? Que dúvidas ele tem?', tipo: 'area' }
        ] },
        { secao: 'Personalidade e voz', perguntas: [
          { id: 'autoridade', t: 'Seu estilo de autoridade é mais…', tipo: 'radio', op: ['Científico', 'Acolhedor', 'Provocador', 'Executivo', 'Inspirador', 'Transformador'] },
          { id: 'tom', t: 'Que tons combinam com você?', tipo: 'check', op: ['Técnico', 'Didático', 'Humano', 'Direto', 'Sofisticado', 'Inspirador', 'Calmo', 'Firme', 'Próximo', 'Premium'] },
          { id: 'nao_parecer', t: 'Como você NÃO quer parecer?', tipo: 'area' },
          { id: 'palavras', t: 'Palavras e frases que você usa com frequência', tipo: 'area' },
          { id: 'evitar', t: 'Palavras que você não quer usar', tipo: 'area' },
          { id: 'pessoa', t: 'Prefere falar em…', tipo: 'radio', op: ['Primeira pessoa (eu)', 'Plural (nós)', 'Misturar os dois'] }
        ] },
        { secao: 'Conteúdo e conexão', ajuda: 'O que você pode mostrar sem perder autoridade.', perguntas: [
          { id: 'bastidores', t: 'Que lado seu quase ninguém conhece?', a: 'Hobbies, família, rotina, viagens, fé.', tipo: 'area' },
          { id: 'mitos', t: 'Que mitos do seu mercado você pode desmistificar?', tipo: 'area' },
          { id: 'resultados', t: 'Que resultados e histórias representam o seu trabalho?', a: 'Sempre respeitando a ética da sua profissão.', tipo: 'area' },
          { id: 'comunidade', t: 'Você gostaria de criar uma comunidade (grupo, eventos, clube)?', tipo: 'radio', op: ['Sim', 'Talvez no futuro', 'Não'] },
          { id: 'manifesto', t: 'Complete: "Eu não aceito mais…" / "Eu defendo…"', tipo: 'area' }
        ] },
        refs('Fotos profissionais, logo atual, materiais que você já usa.')
      ]
    },
    {
      id: 'marca', nome: 'Marca e Identidade Visual', grupo: 'Marca',
      resumo: 'Criação da marca (logo) e do sistema visual: cores, tipografia e aplicações.',
      inclui: ['Criação da marca', 'Cores e tipografia', 'Kit da marca em PDF com regras de uso', 'Arquivos em PNG, PDF e SVG', 'Apresentação da marca (pode ser por videochamada)'],
      etapas: FLUXO,
      briefing: [
        { secao: 'O negócio', perguntas: [
          { id: 'tipo', t: 'A marca é para', tipo: 'radio', req: true, op: ['Empresa', 'Produto', 'Serviço', 'Profissional (marca pessoal)', 'Evento', 'Selo ou campanha', 'Site ou aplicativo', 'Outro'] },
          { id: 'nome', t: 'Nome que vai na marca', tipo: 'texto', req: true },
          { id: 'nome_porque', t: 'Por que esse nome? Tem algum significado?', tipo: 'area' },
          { id: 'oque', t: 'O que você vende ou oferece?', tipo: 'area', req: true },
          { id: 'publico', t: 'Quem é o seu público?', a: 'Ex.: mulheres acima de 35, classe A, que se preocupam com saúde.', tipo: 'area', req: true },
          { id: 'concorrentes', t: 'Concorrentes (Instagram ou site)', tipo: 'area' }
        ] },
        { secao: 'Visual', perguntas: [
          { id: 'estrutura', t: 'A marca deve ter', tipo: 'radio', op: ['Só o nome (tipográfica)', 'Símbolo + nome', 'Símbolo + nome + descrição', 'Deixo para o especialista'] },
          { id: 'estilo', t: 'Estilo', tipo: 'check', op: ESTILO },
          { id: 'cores', t: 'Cores que gosta e cores que não quer', a: 'Sem preferência? Teremos liberdade para propor.', tipo: 'area' },
          { id: 'percepcao', t: 'Em 3 palavras, como a marca deve ser percebida?', tipo: 'texto', ph: 'Ex.: confiável, moderna, acolhedora' },
          { id: 'aplicacoes', t: 'Onde a marca vai aparecer primeiro?', tipo: 'check', op: ['Redes sociais', 'Site', 'Fachada', 'Uniforme', 'Embalagem', 'Papelaria', 'Veículo', 'Outro'] }
        ] },
        refs('Logo atual (se houver), referências, fotos.')
      ]
    },
    {
      id: 'naming', nome: 'Naming · Criação de Nome', grupo: 'Marca',
      resumo: 'Criação de nomes para empresas, produtos, serviços e eventos, já pensando em registro e domínio.',
      inclui: ['Pesquisa e conceito', 'Lista curta de nomes com justificativa', 'Checagem inicial de domínio e redes', 'Ponte para o registro da marca'],
      etapas: FLUXO,
      info: 'Um bom nome é curto, fácil de falar e escrever, sem conotação negativa, adequado ao mercado e possível de registrar. Depois de escolhido, você pode seguir direto para a pesquisa de viabilidade e o registro.',
      briefing: [
        { secao: 'O negócio', ajuda: 'Leva cerca de 8 minutos. Não existe resposta certa: escreva do seu jeito. Quanto mais sincero, melhor o resultado. Um bom nome é curto e simples, fácil de lembrar, adequado ao mercado, alinhado aos valores da empresa e disponível para registro de marca e domínio.', perguntas: [
          { id: 'setor', t: 'Setor de atuação', tipo: 'radio', req: true, op: ['Alimentação', 'Moda e beleza', 'Saúde e bem-estar', 'Casa, móveis e decoração', 'Imobiliário e construção', 'Tecnologia', 'Educação', 'Indústria e agronegócio', 'Serviços profissionais', 'Outro'] },
          { id: 'oque', t: 'O que a empresa vai oferecer?', a: 'Principais produtos ou serviços.', tipo: 'area', req: true, ph: 'Ex.: cafeteria com grãos especiais, cafés gelados e venda de café em grão.' },
          { id: 'publico', t: 'Para quem?', a: 'Descreva o seu cliente ideal.', tipo: 'area', req: true, ph: 'Ex.: profissionais de 25 a 45 anos que trabalham no centro e valorizam um café de qualidade.' },
          { id: 'canal', t: 'Canal de venda', tipo: 'radio', req: true, op: ['Presencial', 'Online', 'Presencial e online'] },
          { id: 'alcance', t: 'Onde a empresa vai atuar?', a: 'Isso define se o nome precisa funcionar em outros idiomas.', tipo: 'radio', req: true, op: ['Na minha cidade ou região', 'Em todo o Brasil', 'No Brasil e no exterior'] },
          { id: 'diferenciais', t: 'Quais são os diferenciais da empresa?', a: 'O que faz o cliente escolher você e não o concorrente.', tipo: 'area', req: true, ph: 'Ex.: entrega em 2 horas, atendimento personalizado, produção artesanal.' },
          { id: 'concorrentes', t: 'Quem são os principais concorrentes?', a: 'Nome, Instagram ou site.', tipo: 'area', ph: 'Ex.: Café Central, @cafedobairro' }
        ] },
        { secao: 'O nome', perguntas: [
          { id: 'estilos', t: 'Quais estilos de nome agradam mais a você?', a: 'Marque quantos quiser. Os exemplos ajudam a entender cada tipo.', tipo: 'check', req: true, op: ['Nome composto — Peixe Urbano, Coca-Cola, Casas Bahia', 'Frase ou expressão — China in Box, Do Bem, Café do Ponto', 'Mistura de palavras — Brastemp, Nescau, LocaWeb', 'Palavra estrangeira — Cielo, Itaú, Lupo', 'Palavra real — Devassa, Alpino, Extra', 'Palavra modificada — Kibon, Tok&Stok', "Nome próprio — McDonald's, Gerdau, Dudalina", 'Sigla ou acrônimo — TAM, CBN, AM/PM', 'Numeral — 7UP, 3 Corações', 'Palavra com afixo — Suquita, Imaginarium', 'Inventado ou de origem obscura — Kodak, Skol, Zoomp', 'Não tenho preferência'] },
          { id: 'soar', t: 'Como a marca deve soar?', a: 'Escolha até 3.', tipo: 'check', req: true, op: ['Sofisticada', 'Acessível', 'Moderna', 'Tradicional', 'Acolhedora', 'Divertida', 'Séria', 'Ousada', 'Tecnológica', 'Natural'] },
          { id: 'idioma', t: 'Idioma do nome', tipo: 'radio', req: true, op: ['Português', 'Inglês', 'Outro idioma', 'Indiferente'] },
          { id: 'gosta', t: 'Há nomes de empresas que você admira?', a: 'Do seu ramo ou de outros. Se puder, diga o que gosta em cada um.', tipo: 'area', ph: 'Ex.: Nubank, pela simplicidade e pelo tom moderno.' },
          { id: 'nao_quer', t: 'O que você não quer no nome?', tipo: 'area', ph: 'Ex.: nomes longos, letras K ou Y, algo parecido com o concorrente.' },
          { id: 'familia', t: 'Gostaria de um nome ligado à família ou à tradição?', tipo: 'radio', req: true, op: ['Sim', 'Não', 'Talvez'] },
          { id: 'familia_refs', t: 'Se sim ou talvez, quais referências?', tipo: 'area', ph: 'Sobrenomes, nomes de pessoas, cidades ou histórias da família.' },
          { id: 'ja_pensou', t: 'Já pensou em algum nome?', a: 'Mesmo que não esteja convencido. Ajuda a entender o caminho.', tipo: 'area' }
        ] },
        { secao: 'Construindo um propósito', ajuda: 'Propósito se descobre, se define e se cumpre. Ele é a soma de quatro forças, o PHDI: Paixão (o que você ama fazer), Habilidade (o que você faz bem), Demanda (o que as pessoas precisam) e Indignação (o que você quer mudar). Propósito é uma causa maior do que você, atende necessidades reais e precisa ser verdadeiro.', perguntas: [
          { id: 'proposito', t: 'O que a sua empresa pode oferecer ao mundo?', tipo: 'area', req: true, ph: 'Ex.: dar às famílias acesso a móveis bonitos e duráveis, sem pagar caro.' },
          { id: 'obs', t: 'Observações adicionais', a: 'Alguma outra informação relevante?', tipo: 'area' }
        ] }
      ]
    },
    {
      id: 'site', nome: 'Website Institucional', grupo: 'Digital',
      resumo: 'Site profissional, rápido e pensado para o Google, sem mensalidade.',
      inclui: ['Design e desenvolvimento', 'Textos finais a partir das suas respostas', 'Registro de domínio (1º ano)', 'Hospedagem (1º ano)', 'Sem mensalidade', 'Suporte para uso'],
      info: 'Não cobramos mensalidade. Você recebe suporte para usar o site. Manutenções e alterações futuras são orçadas à parte, só quando você precisar. Se você já tem domínio ou hospedagem, a gente verifica se dá para aproveitar.',
      etapas: FLUXO,
      briefing: [
        { secao: 'Domínio e hospedagem', perguntas: [
          { id: 'dominio_tem', t: 'Você já tem um domínio (endereço do site)?', tipo: 'radio', req: true, op: ['Sim, já tenho', 'Não, preciso registrar', 'Não sei'] },
          { id: 'dominio', t: 'Qual domínio você tem ou quer?', tipo: 'texto', ph: 'Ex.: suaempresa.com.br' },
          { id: 'hospedagem', t: 'Já tem hospedagem contratada?', tipo: 'radio', op: ['Sim', 'Não', 'Não sei'] },
          { id: 'acesso', t: 'Se já tem, onde está registrado / hospedado?', a: 'Ex.: Registro.br, Hostinger, Wix. Os acessos combinamos depois, com segurança.', tipo: 'texto' }
        ] },
        { secao: 'Sobre o negócio', ajuda: 'Não precisa ser o texto final: escreva do seu jeito, nós finalizamos.', perguntas: [
          { id: 'nome', t: 'Nome da empresa', tipo: 'texto', req: true },
          { id: 'sobre', t: 'Como você descreveria a empresa em poucas palavras?', tipo: 'area', req: true },
          { id: 'historia', t: 'Como chegou até aqui? (história)', tipo: 'area' },
          { id: 'mvv', t: 'Missão, visão e valores (se tiver)', tipo: 'area' },
          { id: 'diferencial', t: 'Por que alguém escolheria vocês e não outro?', tipo: 'area', req: true },
          { id: 'publico', t: 'Quem é o público ideal e que problema ele quer resolver?', tipo: 'area' }
        ] },
        { secao: 'Serviços e produtos', perguntas: [
          { id: 'servicos', t: 'Liste os serviços ou produtos', a: 'Para cada um: o que é, para quem é, benefícios e diferencial.', tipo: 'area', req: true },
          { id: 'jornada', t: 'Como funciona o atendimento, do início ao fim?', tipo: 'area' },
          { id: 'equipe', t: 'Quer apresentar a equipe? Quem faz parte?', a: 'Nome, função e uma linha de formação ou especialidade.', tipo: 'area' },
          { id: 'estrutura', t: 'Como é o espaço físico? Algo chama atenção?', tipo: 'area' },
          { id: 'prova', t: 'Depoimentos, parceiros, clientes ou certificações', tipo: 'area' }
        ] },
        { secao: 'Objetivo e visual', perguntas: [
          { id: 'objetivo', t: 'O que o site deve gerar?', tipo: 'check', op: ['Autoridade', 'Novos clientes', 'Agendamentos', 'Vendas', 'Apresentação institucional'] },
          { id: 'cta', t: 'Qual ação principal o visitante deve fazer?', tipo: 'texto', ph: 'Ex.: chamar no WhatsApp, agendar avaliação' },
          { id: 'estilo', t: 'Como o site deve parecer?', tipo: 'check', op: ['Sofisticado / premium', 'Moderno / tecnológico', 'Acolhedor / humano', 'Minimalista', 'Claro', 'Escuro'] },
          { id: 'area_cliente', t: 'Precisa de links especiais?', a: 'Área do cliente, resultados de exames, catálogo para download, agenda online.', tipo: 'area' }
        ] },
        { secao: 'Contato e localização', perguntas: [
          { id: 'contatos', t: 'Telefone, WhatsApp e e-mail que vão no site', tipo: 'area', req: true },
          { id: 'endereco', t: 'Endereço completo com CEP (se tiver atendimento presencial)', tipo: 'area' },
          { id: 'horario', t: 'Dias e horários de funcionamento', tipo: 'texto' },
          { id: 'redes', t: 'Redes sociais', tipo: 'area', ph: 'Instagram, Facebook, YouTube, LinkedIn' }
        ] },
        refs('Logo, fotos próprias (estrutura, produtos, equipe), catálogos, vídeos.')
      ]
    },
    {
      id: 'apresentacao', nome: 'Apresentação Institucional ou Comercial', grupo: 'Materiais',
      resumo: 'Apresentação para clientes, investidores, parceiros ou patrocinadores, em PDF e PowerPoint.',
      inclui: ['Roteiro e organização do conteúdo', 'Design de todas as páginas', 'PDF e arquivo editável'],
      etapas: FLUXO,
      briefing: [
        { secao: 'Objetivo', perguntas: [
          { id: 'para', t: 'A apresentação é para', tipo: 'radio', req: true, op: ['Clientes (comercial)', 'Investidores', 'Patrocinadores / apoiadores', 'Parceiros', 'Evento ou palestra', 'Apresentação institucional geral'] },
          { id: 'mensagem', t: 'Qual mensagem a pessoa precisa sair sabendo?', tipo: 'area', req: true },
          { id: 'acao', t: 'O que ela deve fazer depois?', tipo: 'texto', ph: 'Ex.: agendar uma conversa, investir, fechar parceria' },
          { id: 'formato', t: 'Formato', tipo: 'check', op: ['PDF', 'PowerPoint', 'Para projetar em tela', 'Para enviar por WhatsApp'] },
          { id: 'paginas', t: 'Número aproximado de páginas', tipo: 'texto', ph: 'Ex.: 8 a 12' },
          { id: 'data', t: 'Data em que precisa usar', tipo: 'texto' }
        ] },
        { secao: 'Conteúdo', ajuda: 'Escreva em tópicos. Nós organizamos e lapidamos.', perguntas: [
          { id: 'quem', t: 'Quem são vocês: história, propósito e números', tipo: 'area', req: true },
          { id: 'oferta', t: 'O que vocês oferecem (produtos, serviços, projetos ou atividades)', tipo: 'area', req: true },
          { id: 'diferenciais', t: 'Diferenciais e provas (resultados, clientes, depoimentos, certificações)', tipo: 'area' },
          { id: 'publico', t: 'Para quem vocês trabalham', tipo: 'area' },
          { id: 'invest', t: 'Se for para investidores: oportunidade, aporte mínimo, retorno, prazos e garantias', tipo: 'area' },
          { id: 'contato', t: 'Contato que vai no final', tipo: 'area' }
        ] },
        refs('Logo, fotos em boa qualidade, logos de parceiros, plantas, gráficos.')
      ]
    },
    {
      id: 'capa', nome: 'Capa de Livro', grupo: 'Editorial',
      resumo: 'Design de capa, contracapa, lombada e orelhas, pronto para a gráfica e para o digital.',
      inclui: ['Capa, lombada e contracapa', 'Orelhas (se houver)', 'Arquivo final para a gráfica', 'Versão para e-book e divulgação'],
      etapas: FLUXO,
      briefing: [
        { secao: 'O livro', perguntas: [
          { id: 'titulo', t: 'Título', tipo: 'texto', req: true },
          { id: 'subtitulo', t: 'Subtítulo (se houver)', tipo: 'texto' },
          { id: 'autor', t: 'Autor (como deve aparecer na capa)', tipo: 'texto', req: true },
          { id: 'editora', t: 'Editora ou selo (se houver)', tipo: 'texto' },
          { id: 'colecao', t: 'Faz parte de uma coleção?', tipo: 'texto', ph: 'Nome da coleção, se houver' },
          { id: 'resumo', t: 'Sobre o que é o livro e para quem?', a: 'A ideia central, o propósito e o público.', tipo: 'area', req: true }
        ] },
        { secao: 'A capa', perguntas: [
          { id: 'sentimento', t: 'Que sentimento a capa deve transmitir?', tipo: 'check', op: ['Inspiração', 'Leveza', 'Espiritualidade', 'Conhecimento', 'Mistério', 'Impacto', 'Acolhimento', 'Esperança'] },
          { id: 'estilo', t: 'Estilo visual', tipo: 'check', op: ['Moderno', 'Minimalista', 'Clássico', 'Artístico', 'Conceitual', 'Ilustrado', 'Fotográfico'] },
          { id: 'cores', t: 'Cores desejadas ou a evitar', tipo: 'area' },
          { id: 'foto_autor', t: 'Vai foto do autor?', tipo: 'radio', op: ['Sim, na orelha', 'Sim, na contracapa', 'Não'] }
        ] },
        { secao: 'Textos', ajuda: 'Pode colar rascunhos: revisamos o encaixe com você.', perguntas: [
          { id: 'contracapa', t: 'Texto da contracapa', tipo: 'area' },
          { id: 'sinopse', t: 'Sinopse', tipo: 'area' },
          { id: 'orelha1', t: 'Texto da orelha 1', tipo: 'area' },
          { id: 'orelha2', t: 'Texto da orelha 2 (minibiografia do autor, por exemplo)', tipo: 'area' }
        ] },
        { secao: 'Dados técnicos', ajuda: 'Se não souber, a gráfica ou a editora informam. Pode enviar a faca da gráfica.', perguntas: [
          { id: 'formato', t: 'Formato do livro', tipo: 'radio', op: ['14 x 21 cm', '16 x 23 cm', '15,5 x 23 cm', 'Outro', 'Ainda não sei'] },
          { id: 'formato_outro', t: 'Se outro, qual?', tipo: 'texto' },
          { id: 'orelhas', t: 'Terá orelhas?', tipo: 'radio', op: ['Sim', 'Não', 'Ainda não sei'] },
          { id: 'medida_orelha', t: 'Largura das orelhas', tipo: 'texto', ph: 'Ex.: 9 cm' },
          { id: 'lombada', t: 'Largura da lombada, ou nº de páginas e papel', tipo: 'texto', ph: 'Ex.: 1,2 cm ou 180 págs. pólen 80 g' },
          { id: 'sangria', t: 'Sangria pedida pela gráfica', tipo: 'texto', ph: 'Ex.: 5 mm' },
          { id: 'publicacao', t: 'Publicação', tipo: 'radio', op: ['Impresso', 'Digital (e-book)', 'Os dois'] },
          { id: 'isbn', t: 'ISBN e código de barras (se já tiver)', tipo: 'texto' }
        ] },
        refs('Foto do autor, logo da editora, faca da gráfica, capas de referência. Contatos e Instagram do autor podem ir em "Algo mais".')
      ]
    },
    {
      id: 'embalagem', nome: 'Embalagem e Rótulo', grupo: 'Materiais',
      resumo: 'Design de embalagem que se destaca na prateleira e respeita as informações obrigatórias.',
      inclui: ['Conceito e design da frente e verso', 'Variações da linha', 'Arquivo final para a gráfica'],
      etapas: FLUXO,
      briefing: [
        { secao: 'O produto', perguntas: [
          { id: 'produto', t: 'Qual é o produto?', tipo: 'area', req: true, ph: 'Ex.: café torrado e moído 500 g' },
          { id: 'variacoes', t: 'Terá variações (sabores, tamanhos, linhas)?', tipo: 'area' },
          { id: 'formato', t: 'Tipo de embalagem e medidas', a: 'Pacote, lata, caixa, rótulo… Se tiver a faca do fornecedor, anexe no final.', tipo: 'area' },
          { id: 'onde', t: 'Onde será vendido?', tipo: 'check', op: ['Supermercado', 'Loja própria', 'Online', 'Empório / gourmet', 'Brinde ou evento'] },
          { id: 'diferencial', t: 'O que torna esse produto diferente dos concorrentes?', tipo: 'area', req: true }
        ] },
        { secao: 'Visual', perguntas: [
          { id: 'percebido', t: 'Como quer que seja percebido?', tipo: 'check', op: ['Tradicional', 'Premium', 'Moderno', 'Popular', 'Artesanal', 'Institucional'] },
          { id: 'estilo', t: 'Estilo', tipo: 'check', op: ['Clássico', 'Minimalista', 'Elegante', 'Robusto', 'Clean', 'Impactante'] },
          { id: 'cores_marca', t: 'Deve seguir as cores da marca?', tipo: 'radio', op: ['Sim', 'Não', 'Parcialmente'] },
          { id: 'elementos', t: 'Elementos desejados', tipo: 'check', op: ['Ilustrações', 'Grafismos', 'Texturas', 'Fotos', 'Selos', 'Ícones', 'Visual mais limpo'] },
          { id: 'frente', t: 'O que precisa estar em destaque na frente?', tipo: 'check', op: ['Marca', 'Nome do produto', 'Origem', 'Intensidade / sabor', 'Peso', 'Selo de qualidade'] },
          { id: 'acabamento', t: 'Acabamento especial', tipo: 'check', op: ['Fosco', 'Brilho', 'Verniz localizado', 'Dourado / hot stamping', 'Ainda não sei'] },
          { id: 'sentir', t: 'Ao ver na prateleira, o cliente deve pensar ou sentir…', tipo: 'area' }
        ] },
        { secao: 'Informações obrigatórias', ajuda: 'Peso, validade, lote, fabricante, CNPJ, ingredientes, tabela nutricional, código de barras, SAC, registros legais.', perguntas: [
          { id: 'tecnicas', t: 'Os textos técnicos e obrigatórios já estão definidos?', tipo: 'radio', op: ['Sim, vou anexar', 'Parcialmente', 'Ainda não'] },
          { id: 'preparo', t: 'Modo de preparo, conservação ou história da fabricação vão na embalagem?', tipo: 'area' }
        ] },
        refs('Logo, faca do fornecedor, textos técnicos, embalagens de referência.')
      ]
    },
    {
      id: 'selo', nome: 'Selo Comemorativo ou de Campanha', grupo: 'Marca',
      resumo: 'Selo para aniversário da empresa, campanha ou ocasião especial, pronto para todas as aplicações.',
      inclui: ['Criação do selo', 'Versões para fundos claros e escuros', 'Arquivos para redes, site e impressão'],
      etapas: FLUXO,
      briefing: [
        { secao: 'O selo', perguntas: [
          { id: 'motivo', t: 'O que vamos celebrar ou comunicar?', tipo: 'area', req: true, ph: 'Ex.: 35 anos da empresa' },
          { id: 'mensagem', t: 'Mensagem principal', tipo: 'check', op: ['Tradição', 'Solidez', 'Inovação', 'Excelência', 'Legado', 'Crescimento', 'Gratidão'] },
          { id: 'elementos', t: 'Elementos que precisam aparecer', tipo: 'area', ph: 'Número, a palavra "anos", ano de fundação, frase…' },
          { id: 'estilo', t: 'Estilo', tipo: 'check', op: ['Clássico / elegante', 'Moderno / minimalista', 'Premium', 'Corporativo', 'Criativo', 'Tecnológico'] },
          { id: 'cores', t: 'Manter as cores da marca ou usar outras?', tipo: 'area' },
          { id: 'onde', t: 'Onde será usado?', tipo: 'check', op: ['Redes sociais', 'Site', 'Assinatura de e-mail', 'Embalagens', 'Papelaria', 'Uniformes', 'Veículos', 'Campanhas', 'Brindes e placas'] }
        ] },
        refs('Logo da empresa em boa qualidade.')
      ]
    },
    {
      id: 'conteudo', nome: 'Conteúdo de Conexão (Lifestyle)', grupo: 'Conteúdo',
      resumo: 'Banco de pautas humanizadas a partir da sua rotina e do seu estilo de vida.',
      inclui: ['Mapa de rotina e temas', 'Linhas editoriais de conexão', 'Sugestões de stories e posts'],
      etapas: FLUXO,
      briefing: [
        { secao: 'Sua rotina', ajuda: 'Descreva uma semana normal. Manhã, tarde e noite, do seu jeito.', perguntas: [
          { id: 'semana', t: 'Segunda a sexta', tipo: 'area', req: true },
          { id: 'fimsemana', t: 'Sábado e domingo', tipo: 'area' },
          { id: 'manha', t: 'Você tem um ritual da manhã? Como se motiva para o dia?', tipo: 'area' }
        ] },
        { secao: 'Quem você é fora do trabalho', perguntas: [
          { id: 'hobbies', t: 'Hobbies, esportes e o que ama fazer no tempo livre', tipo: 'area' },
          { id: 'fe', t: 'Fé, espiritualidade e bem-estar', tipo: 'area' },
          { id: 'familia', t: 'Família e relacionamentos (o que pode ser mostrado)', tipo: 'area' },
          { id: 'cultura', t: 'Livros, filmes, séries e cursos que marcaram você', tipo: 'area' },
          { id: 'viagens', t: 'Viagens e lugares que te impactaram', tipo: 'area' },
          { id: 'estilo', t: 'Seu estilo em 3 palavras (moda, casa, comida)', tipo: 'texto' },
          { id: 'causas', t: 'Causas, projetos sociais e sustentabilidade', tipo: 'area' },
          { id: 'sonhos', t: 'Sonhos de curto, médio e longo prazo', tipo: 'area' },
          { id: 'limites', t: 'O que NÃO deve aparecer de jeito nenhum?', tipo: 'area', req: true }
        ] },
        refs('Fotos do dia a dia que podem ser usadas.')
      ]
    },
    {
      id: 'campanha', nome: 'Campanha', grupo: 'Conteúdo',
      resumo: 'Conceito e peças de uma campanha com começo, meio e fim.',
      inclui: ['Conceito e mensagem', 'Peças digitais e impressas combinadas', 'Calendário de publicação'],
      etapas: FLUXO,
      briefing: [
        { secao: 'A campanha', perguntas: [
          { id: 'objetivo', t: 'Objetivo da campanha', tipo: 'area', req: true, ph: 'Ex.: lançamento, data especial, endomarketing, evento' },
          { id: 'publico', t: 'Para quem?', tipo: 'radio', op: ['Clientes', 'Colaboradores (interna)', 'Público em geral', 'Parceiros'] },
          { id: 'periodo', t: 'Período e data de início', tipo: 'texto', req: true },
          { id: 'mensagem', t: 'Mensagem principal', tipo: 'area' },
          { id: 'pecas', t: 'Peças necessárias', tipo: 'check', op: ['Posts e stories', 'Carrossel', 'Vídeo', 'Banner / faixa', 'Cartaz', 'E-mail', 'Comunicado interno', 'Brinde', 'Outros'] },
          { id: 'oferta', t: 'Tem oferta, regra ou regulamento?', tipo: 'area' }
        ] },
        refs('Logo, fotos, campanhas anteriores.')
      ]
    },
    {
      id: 'registro', nome: 'Registro de Marca no INPI', grupo: 'Proteção', registro: true,
      resumo: 'Proteção da sua marca em todo o Brasil, com acompanhamento jurídico do começo ao fim.',
      inclui: ['Pesquisa de viabilidade', 'Procuração e protocolo no INPI', 'Acompanhamento do processo (2 a 3 anos)', 'Válido em todo o território nacional'],
      info: 'O processo dura em média de 2 a 3 anos e o valor do serviço cobre todo o período. As taxas do INPI (GRU) são pagas ao governo, no início e no final; pode haver taxa extra se houver alguma intercorrência no processo. Cuidado com golpes: não pague boletos nem responda e-mails sobre o seu registro. Tudo acontece somente aqui.',
      etapas: FLUXO_REGISTRO,
      briefing: [
        { secao: 'A marca', perguntas: [
          { id: 'marca', t: 'Nome da marca a registrar', tipo: 'texto', req: true },
          { id: 'atividade', t: 'O que a empresa faz ou vende com essa marca?', a: 'Isso define a classe do registro.', tipo: 'area', req: true },
          { id: 'logo', t: 'Logo (se for registrar com o desenho)', tipo: 'arquivo' }
        ] }
      ],
      titular: [
        { id: 'razao', t: 'Razão social (ou nome completo, se pessoa física)', tipo: 'texto', req: true },
        { id: 'cnpj', t: 'CNPJ (ou CPF)', tipo: 'texto', req: true },
        { id: 'telefone', t: 'DDD + telefone', tipo: 'texto', req: true },
        { id: 'endereco', t: 'Endereço completo com CEP', tipo: 'area', req: true },
        { id: 'email', t: 'E-mail', tipo: 'texto', req: true },
        { id: 'proprietario', t: 'Nome do proprietário / representante legal', tipo: 'texto', req: true },
        { id: 'cpf', t: 'CPF do proprietário', tipo: 'texto', req: true },
        { id: 'estado_civil', t: 'Nacionalidade, estado civil, profissão e RG do proprietário', a: 'Ex.: brasileiro, casado, empresário, RG 12.345.678-9. Vai na procuração.', tipo: 'texto' }
      ]
    }
  ];

  /* Ordem de serviço: dados comuns a todos os serviços */
  var DADOS_OS = [
    { id: 'razao', t: 'Razão social (ou nome completo)', tipo: 'texto', req: true },
    { id: 'doc', t: 'CNPJ ou CPF', tipo: 'texto', req: true },
    { id: 'responsavel', t: 'Nome completo do responsável', tipo: 'texto', req: true },
    { id: 'cpf_resp', t: 'CPF do responsável', tipo: 'texto' },
    { id: 'cep', t: 'CEP', tipo: 'cep', req: true },
    { id: 'endereco', t: 'Endereço completo', tipo: 'area', req: true },
    { id: 'email', t: 'E-mail', tipo: 'texto', req: true },
    { id: 'whatsapp', t: 'Celular / WhatsApp', tipo: 'texto', req: true }
  ];

  var PECAS = [
    { g: 'Peças digitais', op: ['Imagem de perfil', 'Cartão virtual', 'Papel timbrado (Word)', 'Assinatura de e-mail', 'Figurinhas de WhatsApp'] },
    { g: 'Papelaria corporativa', op: ['Cartão de visita', 'Papel timbrado', 'Envelope', 'Pasta'] },
    { g: 'Peças institucionais', op: ['Crachá', 'Uniforme', 'Envelopamento de veículo', 'Fachada', 'Identidade de ambientes'] },
    { g: 'Peças para lojas', op: ['Sacola', 'Papel de seda', 'Caixa para e-commerce', 'Tag', 'Adesivo', 'Cartão gratidão', 'Catálogo ou cardápio'] }
  ];

  var PRAZO_ARQUIVOS_DIAS = 180; /* 6 meses */

  function servico(id) { for (var i = 0; i < SERVICOS.length; i++) if (SERVICOS[i].id === id) return SERVICOS[i]; return null; }
  function etapasDe(ids) { return (ids || []).some(function (i) { return i === 'registro'; }) && ids.length === 1 ? FLUXO_REGISTRO : FLUXO; }

  g.ATD = { ETAPAS: ETAPAS, FLUXO: FLUXO, FLUXO_REGISTRO: FLUXO_REGISTRO, SERVICOS: SERVICOS, DADOS_OS: DADOS_OS, PECAS: PECAS,
    PRAZO_ARQUIVOS_DIAS: PRAZO_ARQUIVOS_DIAS, servico: servico, etapasDe: etapasDe,
    ZAP: '5512996602626', SITE: 'https://www.wilsonamorim.com.br' };
})(typeof window !== 'undefined' ? window : this);
