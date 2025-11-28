
export const messages = [
    {
      id: "wa-problema-cadastro",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Problema no cadastro PIX",
      whatsapp: {
        contact: "Suporte PIX 24h",
        status: "digitando...",
        time: "08:15",
        avatar: { text: "PX", color: "#f97316" },
        tags: ["Não verificado", "PIX"],
        messages: [
          {
            from: "other",
            html: `Bom dia! Identificamos um <span class="suspect" data-suspect="erro-pix">erro no cadastro da sua chave PIX</span>.`,
          },
          {
            from: "other",
            html: `Para corrigir, acesse <span class="suspect" data-suspect="link-falso">pix-ajuste.app/br</span> e escaneie o QR code.`,
          },
          {
            from: "other",
            html: `Envie o <span class="suspect" data-suspect="codigo-sms">código que chegar por SMS</span> ou sua chave será desativada.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "erro-pix",
          label: "Erro inexistente",
          explanation:
            "Bancos não avisam por WhatsApp sobre erros genéricos no cadastro do PIX.",
        },
        {
          id: "link-falso",
          label: "Link fora do domínio oficial",
          explanation: "Sites legítimos usam domínios do banco ou do gov.br.",
        },
        {
          id: "codigo-sms",
          label: "Pedido de código de verificação",
          explanation: "Nunca compartilhe códigos recebidos por SMS.",
        },
      ],
      feedback: {
        phishSummary: "Golpe usa falso erro no cadastro e QR code para roubar acesso.",
        tips: [
          "Configure alertas apenas no app oficial.",
          "Não compartilhe códigos de verificação.",
        ],
      },
    },
    {
      id: "wa-pix-bloqueado",
      channel: "WhatsApp",
      isPhishing: true,
      title: "PIX bloqueado por suspeita",
      whatsapp: {
        contact: "Equipe Monitoramento",
        status: "online",
        time: "09:02",
        avatar: { text: "EM", color: "#e11d48" },
        tags: ["Alerta", "Urgente"],
        messages: [
          {
            from: "other",
            html: `⚠️ Detectamos <span class="suspect" data-suspect="transacao">transação suspeita</span> de R$ 4.800,00.`,
          },
          {
            from: "other",
            html: `Para evitar o bloqueio permanente, confirme seus dados no link <span class="suspect" data-suspect="link-suspeito">pix-protecao.io</span>.`,
          },
          {
            from: "other",
            html: `Sem a <span class="suspect" data-suspect="ameaca">confirmação em 2h</span>, sua conta ficará inativa.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "transacao",
          label: "Transação desconhecida",
          explanation: "Golpistas inventam valores altos para gerar medo.",
        },
        {
          id: "link-suspeito",
          label: "Domínio estranho",
          explanation: "Bancos brasileiros usam .com.br ou domínios oficiais.",
        },
        {
          id: "ameaca",
          label: "Ameaça de bloqueio",
          explanation: "Bloqueios reais são comunicados pelo app e não exigem links.",
        },
      ],
      feedback: {
        phishSummary: "Mensagem intimida com bloqueio para roubar dados.",
        tips: [
          "Cheque alertas apenas no app do banco.",
          "Desconfie de links encurtados ou domínios estrangeiros.",
        ],
      },
    },
    {
      id: "wa-reembolso-pix",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Reembolso do PIX",
      whatsapp: {
        contact: "Central Reembolsos",
        status: "online",
        time: "11:25",
        avatar: { text: "CR", color: "#c084fc" },
        tags: ["Oferta", "PIX"],
        messages: [
          {
            from: "other",
            html: `Temos um <span class="suspect" data-suspect="valor">reembolso de R$ 312,80</span> disponível pra você.`,
          },
          {
            from: "other",
            html: `Preencha o formulário <span class="suspect" data-suspect="formulario">pix-retorno.digital/forms</span> com seus dados bancários.`,
          },
          {
            from: "other",
            html: `Sem confirmar hoje, <span class="suspect" data-suspect="prazo">o valor expira</span>.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "valor",
          label: "Valor inesperado",
          explanation: "Golpes prometem dinheiro fácil para obter informações.",
        },
        {
          id: "formulario",
          label: "Formulário externo",
          explanation: "Reembolsos verdadeiros são feitos automaticamente pelo banco.",
        },
      ],
      falsePositives: [
        {
          id: "prazo",
          label: "Prazo de expiração",
          explanation: "Embora prazos possam parecer suspeitos, neste caso o prazo é apenas uma tática de pressão psicológica. O verdadeiro problema são o valor inesperado e o formulário externo.",
        },
      ],
      feedback: {
        phishSummary: "Promessa de reembolso para capturar dados bancários.",
        tips: [
          "Verifique extratos antes de fornecer informações.",
          "Nunca compartilhe dados por links não oficiais.",
        ],
      },
    },
    {
      id: "wa-limite-aumentado",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Limite PIX aumentado",
      whatsapp: {
        contact: "Gerente Digital",
        status: "online",
        time: "17:40",
        avatar: { text: "GD", color: "#10b981" },
        tags: ["Promoção", "PIX"],
        messages: [
          {
            from: "other",
            html: `Parabéns! Oferecemos <span class="suspect" data-suspect="oferta">aumento imediato do limite PIX</span>.`,
          },
          {
            from: "other",
            html: `Basta confirmar identidade no painel <span class="suspect" data-suspect="sistema">limiteplus.app/banco</span>.`,
          },
          {
            from: "other",
            html: `Envie novamente sua <span class="suspect" data-suspect="selfie">selfie e documento</span>.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "oferta",
          label: "Oferta não solicitada",
          explanation: "Mudanças de limite são feitas somente no app ou agência.",
        },
        {
          id: "sistema",
          label: "Sistema externo",
          explanation: "Bancos não pedem selfies fora do aplicativo oficial.",
        },
      ],
      falsePositives: [
        {
          id: "selfie",
          label: "Pedido de selfie e documento",
          explanation: "Embora pedir documentos possa parecer suspeito, o problema real aqui é que isso está sendo pedido fora do sistema oficial do banco. O pedido em si não é o problema - o problema é o contexto (sistema externo).",
        },
      ],
      feedback: {
        phishSummary: "Golpe promete limite maior para roubar documentos.",
        tips: [
          "Confirme ofertas com seu gerente no canal oficial.",
          "Desconfie de links desconhecidos pedindo biometria.",
        ],
      },
    },
    {
      id: "wa-acesso-suspeito",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Acesso suspeito na conta",
      whatsapp: {
        contact: "Segurança Banco Aurora",
        status: "online",
        time: "07:58",
        avatar: { text: "BA", color: "#f87171" },
        tags: ["Segurança", "Conta"],
        messages: [
          {
            from: "other",
            html: `Identificamos <span class="suspect" data-suspect="login">login não reconhecido</span> em Fortaleza.`,
          },
          {
            from: "other",
            html: `Clique em <span class="suspect" data-suspect="link">aurora-protecao.net</span> e confirme sua senha/token para bloquear.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "login",
          label: "Cidade aleatória",
          explanation: "Golpes inventam acessos distantes para assustar.",
        },
        {
          id: "link",
          label: "Site não oficial",
          explanation: "Bloqueio é feito dentro do aplicativo do banco.",
        },
      ],
      feedback: {
        phishSummary: "Mensagem de acesso suspeito empurra link falso.",
        tips: [
          "Ative notificações oficiais do banco.",
          "Nunca informe senhas fora do app.",
        ],
      },
    },
    {
      id: "wa-cartao-bloqueado",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Cartão bloqueado",
      whatsapp: {
        contact: "Central Cartões",
        status: "online",
        time: "12:11",
        avatar: { text: "CC", color: "#facc15" },
        tags: ["Cartão", "Urgente"],
        messages: [
          {
            from: "other",
            html: `<span class="suspect" data-suspect="bloqueio">Seu cartão foi bloqueado</span> por segurança.`,
          },
          {
            from: "other",
            html: `Para liberar, preencha <span class="suspect" data-suspect="dados">número completo + CVV</span> no link abaixo.`,
          },
          {
            from: "other",
            html: `<span class="suspect" data-suspect="link-cartao">cartoes-reativar.com</span>`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "bloqueio",
          label: "Bloqueio não confirmado",
          explanation: "Bloqueios são informados pelo app e por SMS oficial.",
        },
        {
          id: "dados",
          label: "Pedido de dados completos",
          explanation: "Nenhum banco pede CVV por chat.",
        },
        {
          id: "link-cartao",
          label: "Link externo",
          explanation: "Desbloqueio é feito no app ou telefone oficial.",
        },
      ],
      feedback: {
        phishSummary: "Golpe tenta roubar dados do cartão via link.",
        tips: [
          "Use apenas canais oficiais para desbloquear cartões.",
          "Nunca informe CVV ou senha em formulários.",
        ],
      },
    },
    {
      id: "wa-emprestimo-preaprovado",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Empréstimo pré-aprovado",
      whatsapp: {
        contact: "Financeira Premium",
        status: "online",
        time: "14:45",
        avatar: { text: "FP", color: "#a855f7" },
        tags: ["Oferta", "Crédito"],
        messages: [
          {
            from: "other",
            html: `Você foi selecionado para <span class="suspect" data-suspect="taxa">empréstimo com juros de 0,59%</span>.`,
          },
          {
            from: "other",
            html: `Antecipe <span class="suspect" data-suspect="antecipacao">R$ 199 de taxa</span> para liberar o depósito hoje.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "taxa",
          label: "Taxa irreal",
          explanation: "Ofertas milagrosas são iscas comuns.",
        },
        {
          id: "antecipacao",
          label: "Antecipação obrigatória",
          explanation: "Nenhum banco exige pagamento antecipado para liberar empréstimo.",
        },
      ],
      feedback: {
        phishSummary: "Promessa de crédito barato com taxa antecipada.",
        tips: [
          "Pesquise CNPJ e reputação antes de contratar crédito.",
          "Desconfie de pagamentos antecipados.",
        ],
      },
    },
    {
      id: "wa-premio-sorteio",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Prêmio de sorteio",
      whatsapp: {
        contact: "Promoções MegaStore",
        status: "online",
        time: "16:08",
        avatar: { text: "PM", color: "#f97316" },
        tags: ["Promoção"],
        messages: [
          {
            from: "other",
            html: `Parabéns! Você ganhou <span class="suspect" data-suspect="premio">um iPhone 15 no sorteio PIX</span>.`,
          },
          {
            from: "other",
            html: `Pague <span class="suspect" data-suspect="taxa-premio">taxa de liberação R$ 89</span> via PIX chave premios@megastore.vip.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "premio",
          label: "Sorteio inexistente",
          explanation: "Golpes usam marcas famosas sem autorização.",
        },
        {
          id: "taxa-premio",
          label: "Taxa para receber prêmio",
          explanation: "Prêmios reais não exigem pagamentos.",
        },
      ],
      feedback: {
        phishSummary: "Prêmio falso exige taxa via PIX.",
        tips: [
          "Confirme promoções nos canais oficiais da marca.",
          "Nunca pague para resgatar prêmios.",
        ],
      },
    },
    {
      id: "wa-cupom-desconto",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Cupom de desconto",
      whatsapp: {
        contact: "Clube Descontos",
        status: "online",
        time: "18:12",
        avatar: { text: "CD", color: "#fb7185" },
        tags: ["Promoção"],
        messages: [
          {
            from: "other",
            html: `Liberamos <span class="suspect" data-suspect="cupom">cupom exclusivo de 80%</span> para compras hoje.`,
          },
          {
            from: "other",
            html: `Acesse <span class="suspect" data-suspect="link-cupom">loja-premium.store/cupons</span> e preencha seus dados e senha.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "cupom",
          label: "Desconto exagerado",
          explanation: "Golpes prometem benefícios irreais.",
        },
        {
          id: "link-cupom",
          label: "Site genérico",
          explanation: "Cupons legítimos ficam nos sites oficiais das lojas.",
        },
      ],
      feedback: {
        phishSummary: "Desconto irreal direciona para coleta de dados.",
        tips: [
          "Verifique se o link pertence à loja verdadeira.",
          "Não informe senhas em promoções recebidas por mensagem.",
        ],
      },
    },
    {
      id: "wa-conta-luz",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Conta de luz atrasada",
      whatsapp: {
        contact: "Suporte Energia",
        status: "online",
        time: "08:55",
        avatar: { text: "SE", color: "#38bdf8" },
        tags: ["Serviço público"],
        messages: [
          {
            from: "other",
            html: `Consta <span class="suspect" data-suspect="atraso">conta atrasada</span> e o corte ocorrerá hoje.`,
          },
          {
            from: "other",
            html: `Para evitar, pague com <span class="suspect" data-suspect="boleto">boleto com 40% de desconto</span> via link curto.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "atraso",
          label: "Atraso não confirmado",
          explanation: "Companhias enviam avisos pelos canais oficiais e carta registrada.",
        },
        {
          id: "boleto",
          label: "Desconto fora do comum",
          explanation: "Descontos grandes em contas atrasadas indicam fraude.",
        },
      ],
      feedback: {
        phishSummary: "Golpe usa ameaça de corte para forçar pagamento.",
        tips: [
          "Consulte débitos no site ou aplicativo da concessionária.",
          "Evite links encurtados para emitir boletos.",
        ],
      },
    },
    {
      id: "wa-multa-transito",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Multa de trânsito",
      whatsapp: {
        contact: "Detran Notificações",
        status: "online",
        time: "10:32",
        avatar: { text: "DT", color: "#facc15" },
        tags: ["Serviço público"],
        messages: [
          {
            from: "other",
            html: `Você possui <span class="suspect" data-suspect="multa">multa registrada</span> com 70% de desconto se pagar agora.`,
          },
          {
            from: "other",
            html: `Baixe o boleto via <span class="suspect" data-suspect="link-detran">detran-servicos.info</span>.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "multa",
          label: "Multa não identificada",
          explanation: "Notificações oficiais chegam por correspondência ou app gov.br.",
        },
        {
          id: "link-detran",
          label: "Domínio não oficial",
          explanation: "Sites do governo terminam em .gov.br.",
        },
      ],
      feedback: {
        phishSummary: "Falsa multa oferece desconto para captar dados.",
        tips: [
          "Use apenas portais oficiais para consultar multas.",
          "Confirme a procedência do domínio.",
        ],
      },
    },
    {
      id: "wa-instagram-hack",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Conta do Instagram hackeada",
      whatsapp: {
        contact: "Equipe Meta",
        status: "online",
        time: "22:03",
        avatar: { text: "IG", color: "#fb7185" },
        tags: ["Redes sociais"],
        messages: [
          {
            from: "other",
            html: `Detectamos <span class="suspect" data-suspect="alerta">acesso suspeito em sua conta Instagram</span>.`,
          },
          {
            from: "other",
            html: `Reative em <span class="suspect" data-suspect="link-ig">meta-recuperar.com</span> e informe o código enviado por SMS.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "alerta",
          label: "Contato fora do app",
          explanation: "Instagram envia alertas pelo próprio app ou e-mail oficial.",
        },
        {
          id: "link-ig",
          label: "Domínio falso",
          explanation: "Sites oficiais usam facebook.com ou instagram.com.",
        },
      ],
      feedback: {
        phishSummary: "Golpe tenta capturar códigos de autenticação da rede social.",
        tips: [
          "Acesse config > Segurança para revisar logins.",
          "Jamais compartilhe códigos recebidos.",
        ],
      },
    },
    {
      id: "wa-streaming-problema",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Problema na assinatura de streaming",
      whatsapp: {
        contact: "Netflix Pagamentos",
        status: "online",
        time: "13:20",
        avatar: { text: "NF", color: "#ef4444" },
        tags: ["Serviços", "Streaming"],
        messages: [
          {
            from: "other",
            html: `Seu pagamento está <span class="suspect" data-suspect="atraso-stream">em atraso</span> e a conta será cancelada hoje.`,
          },
          {
            from: "other",
            html: `Atualize o cartão em <span class="suspect" data-suspect="link-stream">netflix-suporte-pay.com</span>.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "atraso-stream",
          label: "Atraso inesperado",
          explanation: "Netflix comunica via e-mail oficial, não pelo WhatsApp.",
        },
        {
          id: "link-stream",
          label: "Domínio enganoso",
          explanation: "Endereços legítimos terminam em netflix.com.",
        },
      ],
      feedback: {
        phishSummary: "Notificação falsa direciona para coletar dados do cartão.",
        tips: [
          "Gerencie assinaturas direto no app oficial.",
          "Confira o remetente do e-mail antes de clicar.",
        ],
      },
    },
    {
      id: "wa-vaga-emprego",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Vaga de emprego milagrosa",
      whatsapp: {
        contact: "RH Oportunidades",
        status: "online",
        time: "08:05",
        avatar: { text: "RH", color: "#10b981" },
        tags: ["Emprego"],
        messages: [
          {
            from: "other",
            html: `Estamos contratando sem entrevista para <span class="suspect" data-suspect="vaga">assistente remoto R$ 4.500</span>.`,
          },
          {
            from: "other",
            html: `Para garantir a vaga, pague <span class="suspect" data-suspect="taxa-vaga">R$ 79 do kit treinamento</span>.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "vaga",
          label: "Salário acima do mercado",
          explanation: "Processos sérios têm etapas e entrevistas.",
        },
        {
          id: "taxa-vaga",
          label: "Cobrança para trabalhar",
          explanation: "Empresas idôneas não cobram taxa de contratação.",
        },
      ],
      feedback: {
        phishSummary: "Oferta irreal exige pagamento para reservar vaga.",
        tips: [
          "Pesquise a empresa e confirme o processo seletivo.",
          "Evite pagar para participar de vagas.",
        ],
      },
    },
    {
      id: "wa-trabalho-casa",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Trabalho em casa",
      whatsapp: {
        contact: "Coordenador Home Office",
        status: "online",
        time: "15:37",
        avatar: { text: "HO", color: "#38bdf8" },
        tags: ["Emprego"],
        messages: [
          {
            from: "other",
            html: `Ganhe até <span class="suspect" data-suspect="ganhos">R$ 800 por dia</span> realizando avaliações simples.`,
          },
          {
            from: "other",
            html: `Invista apenas <span class="suspect" data-suspect="investimento">R$ 150</span> para liberar a plataforma.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "ganhos",
          label: "Promessa de lucro fácil",
          explanation: "Ofertas legítimas não prometem ganhos fixos irreais.",
        },
        {
          id: "investimento",
          label: "Investimento obrigatório",
          explanation: "Golpistas usam 'taxa de adesão' para arrecadar.",
        },
      ],
      feedback: {
        phishSummary: "Trabalho falso exige investimento inicial.",
        tips: [
          "Desconfie de ganhos automáticos sem contrato.",
          "Busque vagas em portais reconhecidos.",
        ],
      },
    },
    {
      id: "wa-resultado-exame",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Resultado de exame",
      whatsapp: {
        contact: "Laboratório Diagnus",
        status: "online",
        time: "06:55",
        avatar: { text: "LD", color: "#64748b" },
        tags: ["Saúde"],
        messages: [
          {
            from: "other",
            html: `Seu laudo está <span class="suspect" data-suspect="laudo">com alteração urgente</span>.`,
          },
          {
            from: "other",
            html: `Acesse <span class="suspect" data-suspect="link-laudo">diagnus-saude.info</span> e informe dados do plano.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "laudo",
          label: "Alerta médico genérico",
          explanation: "Laboratórios não detalham resultados sensíveis via WhatsApp.",
        },
        {
          id: "link-laudo",
          label: "Site desconhecido",
          explanation: "Resultados ficam no portal oficial do laboratório.",
        },
      ],
      feedback: {
        phishSummary: "Golpe usa medo com exames para roubar dados do plano.",
        tips: [
          "Confirme com o laboratório pelo telefone oficial.",
          "Acesse resultados apenas pelo portal autenticado.",
        ],
      },
    },
    {
      id: "wa-plano-saude",
      channel: "WhatsApp",
      isPhishing: true,
      title: "Renovação de plano de saúde",
      whatsapp: {
        contact: "Consultor Vitalis",
        status: "online",
        time: "19:18",
        avatar: { text: "VT", color: "#22d3ee" },
        tags: ["Saúde"],
        messages: [
          {
            from: "other",
            html: `Sua renovação vence hoje. Aproveite <span class="suspect" data-suspect="desconto">desconto especial</span>.`,
          },
          {
            from: "other",
            html: `Preencha <span class="suspect" data-suspect="form-saude">formulário com seus dados pessoais e fotos do documento</span>.`,
          },
        ],
      },
      suspiciousElements: [
        {
          id: "desconto",
          label: "Prazo falso",
          explanation: "Planos avisam com antecedência e por e-mail oficial.",
        },
        {
          id: "form-saude",
          label: "Pedido de documentos sensíveis",
          explanation: "Renovações ocorrem no portal do plano.",
        },
      ],
      feedback: {
        phishSummary: "Consultor falso tenta obter documentos de saúde.",
        tips: [
          "Confirme vencimentos com a operadora oficial.",
          "Não envie documentos em formulários não verificados.",
        ],
      },
    },
    {
      id: "wa-safe-gerente",
      channel: "WhatsApp",
      isPhishing: false,
      title: "Contato verificado do banco",
      whatsapp: {
        contact: "Gerente Lívia (verificado)",
        status: "online",
        time: "11:10",
        avatar: { text: "LV", color: "#34d399" },
        tags: ["Contato oficial"],
        messages: [
          {
            from: "other",
            html: `Bom dia! Seu investimento vence amanhã. Conforme falamos por telefone, estou enviando pelo app um documento para assinatura.`,
          },
          {
            from: "other",
            html: `Nenhum link por aqui, ok? Use apenas o aplicativo oficial para confirmar.`,
          },
        ],
      },
      suspiciousElements: [],
      feedback: {
        safeSummary: "Contato legítimo reforça uso do app oficial e não envia links.",
        tips: [
          "Verifique o selo verificado no WhatsApp Business.",
          "Prefira continuar conversas pelo app do banco.",
        ],
      },
    },
    {
      id: "wa-safe-servico",
      channel: "WhatsApp",
      isPhishing: false,
      title: "Serviço contratado",
      whatsapp: {
        contact: "Clínica Bem-Estar",
        status: "online",
        time: "09:47",
        avatar: { text: "CB", color: "#a7f3d0" },
        tags: ["Serviço"],
        messages: [
          {
            from: "other",
            html: `Olá! Confirmando sua consulta de amanhã às 15h. Qualquer alteração pode ser feita pelo nosso app.`,
          },
          {
            from: "other",
            html: `Não solicitamos senhas, apenas confirme aqui mesmo se estiver tudo certo.`,
          },
        ],
      },
      suspiciousElements: [],
      feedback: {
        safeSummary: "Mensagem clara, sem links e referente a serviço esperado.",
        tips: [
          "Mensagens seguras não pedem códigos ou dados sensíveis.",
        ],
      },
    },
    {
      id: "email-bc-notificacao",
      channel: "E-mail",
      isPhishing: true,
      title: "Notificação do Banco Central",
      email: {
        subject: "Notificação urgente sobre PIX",
        subjectHtml:
          '<span class="suspect" data-suspect="assunto-urgente">[Ação obrigatória] Banco Central - regularize seu PIX</span>',
        sender: {
          name: "Banco Central - PIX",
          email: "pix@bcb-gov-br.com",
          emailHtml:
            'pix@<span class="suspect" data-suspect="dominio-falso">bcb-gov-br.com</span>',
        },
        avatarText: "BC",
        avatarColor: "#f97316",
        time: "07:12",
        to: "Você",
        meta: "para mim • Não seguro",
        tags: ["PIX", "Prioridade"],
        bodyHtml: `
          <p>Prezada(o),</p>
          <p>
            Identificamos irregularidades em sua chave PIX. Evite o bloqueio definitivo acessando
            <span class="suspect" data-suspect="link-email">https://pix-bacen.app/regularizar</span>.
          </p>
          <p>
            Faça login com CPF, senha e código do token. Após 1 hora sua chave será desativada.
          </p>
        `,
        attachments: ["Comunicado_PIX.pdf"],
      },
      suspiciousElements: [
        {
          id: "assunto-urgente",
          label: "Assunto alarmista",
          explanation: "Órgãos oficiais não usam linguagem agressiva em massa.",
        },
        {
          id: "dominio-falso",
          label: "Domínio não oficial",
          explanation: "Comunicações do BC utilizam bcb.gov.br.",
        },
        {
          id: "link-email",
          label: "URL incorreta",
          explanation: "Sempre digite manualmente o site oficial do seu banco.",
        },
      ],
      feedback: {
        phishSummary: "E-mail falso do Banco Central direciona a site fraudulento.",
        tips: [
          "Cheque o domínio completo do remetente.",
          "Informações do PIX são tratadas com seu banco, não por e-mail externo.",
        ],
      },
    },
    {
      id: "email-extrato-irregular",
      channel: "E-mail",
      isPhishing: true,
      title: "Extrato com irregularidades",
      email: {
        subject: "Extrato apresenta divergências",
        sender: {
          name: "Banco Vectra",
          email: "alerta@vectra-controle.com",
          emailHtml:
            '<span class="suspect" data-suspect="remetente">alerta@vectra-controle.com</span>',
        },
        avatarText: "BV",
        avatarColor: "#64748b",
        time: "05:40",
        to: "Cliente",
        meta: "para você • anexos potencialmente perigosos",
        tags: ["Conta", "Anexos"],
        bodyHtml: `
          <p>Detectamos <span class="suspect" data-suspect="irregularidade">irregularidades no seu extrato</span>.</p>
          <p>Baixe o anexo e informe seus dados para confirmar. O sistema ficará disponível por 30 minutos.</p>
        `,
        attachments: ["Extrato_suspeito.xlsm"],
      },
      suspiciousElements: [
        {
          id: "remetente",
          label: "Domínio genérico",
          explanation: "Bancos usam domínios próprios (.com.br).",
        },
        {
          id: "irregularidade",
          label: "Problema sem detalhes",
          explanation: "Irregularidades reais são explicadas pelo gerente.",
        },
      ],
      feedback: {
        phishSummary: "Golpe usa anexos maliciosos para capturar dados.",
        tips: [
          "Não abra anexos inesperados.",
          "Confirme com o banco antes de baixar arquivos.",
        ],
      },
    },
    {
      id: "email-atualizacao-cadastral",
      channel: "E-mail",
      isPhishing: true,
      title: "Atualização cadastral obrigatória",
      email: {
        subject: "Atualize seu cadastro em 24h",
        subjectHtml:
          'Atualize seu cadastro em <span class="suspect" data-suspect="prazo">menos de 24h</span>',
        sender: {
          name: "Central de Relacionamento",
          email: "cadastro@bancofenix.atualiza.com",
          emailHtml:
            'cadastro@<span class="suspect" data-suspect="dominio-atualiza">bancofenix.atualiza.com</span>',
        },
        avatarText: "CF",
        avatarColor: "#fb7185",
        time: "09:51",
        to: "Cliente",
        meta: "para mim",
        tags: ["Cadastro"],
        bodyHtml: `
          <p>Por exigência do BACEN precisamos que atualize seus dados clicando em
          <span class="suspect" data-suspect="form-dados">https://cadastro-fenix.com/form</span>.</p>
          <p>Sem a atualização, sua conta será encerrada automaticamente.</p>
        `,
      },
      suspiciousElements: [
        {
          id: "prazo",
          label: "Prazo irreal",
          explanation: "Atualizações não acontecem com ameaça de encerramento imediato.",
        },
        {
          id: "dominio-atualiza",
          label: "Domínio encadeado",
          explanation: "Domínios longos com subdomínios estranhos são suspeitos.",
        },
        {
          id: "form-dados",
          label: "Formulário externo",
          explanation: "Dados pessoais são atualizados dentro do app/site oficial.",
        },
      ],
      feedback: {
        phishSummary: "E-mail exige atualização em site genérico para roubar dados.",
        tips: [
          "Nunca informe dados em formulários enviados por e-mail.",
          "Acesso ao internet banking deve ser digitado manualmente.",
        ],
      },
    },
    {
      id: "email-black-friday",
      channel: "E-mail",
      isPhishing: true,
      title: "Black Friday falsa",
      email: {
        subject: "BLACK FRIDAY imperdível - TVs 90% OFF",
        sender: {
          name: "Loja FastBuy",
          email: "ofertas@fastbuy-br.store",
          emailHtml:
            '<span class="suspect" data-suspect="dominio-fastbuy">ofertas@fastbuy-br.store</span>',
        },
        avatarText: "FB",
        avatarColor: "#facc15",
        time: "03:15",
        to: "Você",
        meta: "classificado como promoção",
        tags: ["Promoção"],
        bodyHtml: `
          <p>Somente hoje TVs de R$ 7.999 por R$ 499.</p>
          <p>Garanta já clicando em <span class="suspect" data-suspect="link-fastbuy">https://fastbuy-br.store/tv</span> e pague via PIX.</p>
        `,
      },
      suspiciousElements: [
        {
          id: "dominio-fastbuy",
          label: "Loja não oficial",
          explanation: "Domínios .store desconhecidos são usados em golpes.",
        },
        {
          id: "link-fastbuy",
          label: "Preço absurdo",
          explanation: "Ofertas muito abaixo do mercado são iscas.",
        },
      ],
      feedback: {
        phishSummary: "Promoção falsa tenta capturar pagamentos PIX.",
        tips: [
          "Pesquise CNPJ e reputação antes de comprar.",
          "Compare preços em sites confiáveis.",
        ],
      },
    },
    {
      id: "email-programa-fidelidade",
      channel: "E-mail",
      isPhishing: true,
      title: "Programa de fidelidade",
      email: {
        subject: "Resgate urgente dos seus pontos",
        sender: {
          name: "Clube Premia",
          email: "noreply@clube-premia.vip",
          emailHtml:
            '<span class="suspect" data-suspect="email-premia">noreply@clube-premia.vip</span>',
        },
        avatarText: "CP",
        avatarColor: "#c084fc",
        time: "13:10",
        to: "Você",
        meta: "para mim",
        tags: ["Fidelidade"],
        bodyHtml: `
          <p>Olá! Você possui 45.000 pontos prestes a expirar hoje.</p>
          <p>Resgate agora em <span class="suspect" data-suspect="link-premia">https://clube-premia.vip/resgatar</span> informando CPF, senha e token.</p>
        `,
      },
      suspiciousElements: [
        {
          id: "email-premia",
          label: "Domínio estranho",
          explanation: "Programas oficiais usam domínios corporativos conhecidos.",
        },
        {
          id: "link-premia",
          label: "Pedido de senha/token",
          explanation: "Resgates legítimos nunca solicitam token por e-mail.",
        },
      ],
      feedback: {
        phishSummary: "Golpe de fidelidade tenta roubar credenciais.",
        tips: [
          "Acesse o programa digitando o site manualmente.",
          "Não informe token fora do app.",
        ],
      },
    },
    // {
    //   id: "email-restituicao-ir",
    //   channel: "E-mail",
    //   isPhishing: true,
    //   title: "Restituição do IR falsa",
    //   email: {
    //     subject: "Restituição disponível para saque",
    //     sender: {
    //       name: "Receita Federal",
    //       email: "receita@gov-servicos.com",
    //       emailHtml:
    //         'receita@<span class="suspect" data-suspect="dominio-ir">gov-servicos.com</span>',
    //     },
    //     avatarText: "RF",
    //     avatarColor: "#0ea5e9",
    //     time: "06:30",
    //     to: "Contribuinte",
    //     meta: "para mim • Não verificado",
    //     tags: ["IRPF"],
    //     bodyHtml: `
    //       <p>Verificamos saldo de restituição pendente.</p>
    //       <p>
    //         Informe seus dados bancários e clique em
    //         <span class="suspect" data-suspect="link-ir">https://receitafederal-ir.com/liberar</span>
    //         para receber hoje.
    //       </p>
    //     `,
    //   },
    //   suspiciousElements: [
    //     {
    //       id: "dominio-ir",
    //       label: "Domínio não gov.br",
    //       explanation: "Receita usa exclusivamente domínios *.gov.br.",
    //     },
    //     {
    //       id: "link-ir",
    //       label: "Site falso",
    //       explanation: "Restituição é acompanhada no portal e-CAC.",
    //     },
    //   ],
    //   feedback: {
    //     phishSummary: "Mensagem se passa pela Receita e pede dados bancários.",
    //     tips: [
    //       "Confira sempre o final do domínio (.gov.br).",
    //       "Use o app oficial Meu Imposto de Renda.",
    //     ],
    //   },
    // },
    // {
    //   id: "email-beneficio-social",
    //   channel: "E-mail",
    //   isPhishing: true,
    //   title: "Benefício social falso",
    //   email: {
    //     subject: "Novo auxílio disponível",
    //     sender: {
    //       name: "Ministério da Cidadania",
    //       email: "programas@cidadao-beneficio.com",
    //       emailHtml:
    //         '<span class="suspect" data-suspect="email-beneficio">programas@cidadao-beneficio.com</span>',
    //     },
    //     avatarText: "MC",
    //     avatarColor: "#16a34a",
    //     time: "11:44",
    //     to: "Família",
    //     meta: "para mim",
    //     tags: ["Benefício"],
    //     bodyHtml: `
    //       <p>Cadastre-se no novo benefício social antecipado.</p>
    //       <p>Complete o formulário <span class="suspect" data-suspect="form-beneficio">beneficio-gov.com/formulario</span> e pague a taxa de R$ 18.</p>
    //     `,
    //   },
    //   suspiciousElements: [
    //     {
    //       id: "email-beneficio",
    //       label: "E-mail fora do domínio gov.br",
    //       explanation: "Programas oficiais usam gov.br.",
    //     },
    //     {
    //       id: "form-beneficio",
    //       label: "Formulário pago",
    //       explanation: "Auxílios reais não cobram taxa de cadastro.",
    //     },
    //   ],
    //   feedback: {
    //     phishSummary: "Golpe promete benefício social com taxa antecipada.",
    //     tips: [
    //       "Consulte o Portal gov.br para novos programas.",
    //       "Benefícios nunca cobram taxa para inscrição.",
    //     ],
    //   },
    // },
    // {
    //   id: "email-atividade-suspeita",
    //   channel: "E-mail",
    //   isPhishing: true,
    //   title: "Atividade suspeita Google",
    //   email: {
    //     subject: "Alerta: login não reconhecido",
    //     sender: {
    //       name: "Google",
    //       email: "no-reply@google-seguranca.com",
    //       emailHtml:
    //         'no-reply@<span class="suspect" data-suspect="dominio-google">google-seguranca.com</span>',
    //     },
    //     avatarText: "G",
    //     avatarColor: "#f87171",
    //     time: "00:20",
    //     to: "você",
    //     meta: "para mim",
    //     tags: ["Segurança"],
    //     bodyHtml: `
    //       <p>Detectamos login desconhecido. Verifique imediatamente.</p>
    //       <p>Clique em <span class="suspect" data-suspect="link-google">https://minha-conta-google.com/revisar</span> e informe senha + código.</p>
    //     `,
    //   },
    //   suspiciousElements: [
    //     {
    //       id: "dominio-google",
    //       label: "Domínio parecido",
    //       explanation: "Alertas oficiais vêm de google.com.",
    //     },
    //     {
    //       id: "link-google",
    //       label: "URL falsa",
    //       explanation: "Nunca digite senha em links desconhecidos.",
    //     },
    //   ],
    //   feedback: {
    //     phishSummary: "E-mail copia layout do Google para roubar credenciais.",
    //     tips: [
    //       "Digite account.google.com manualmente.",
    //       "Ative autenticação em duas etapas.",
    //     ],
    //   },
    // },
    // {
    //   id: "email-armazenamento-cheio",
    //   channel: "E-mail",
    //   isPhishing: true,
    //   title: "Armazenamento cheio",
    //   email: {
    //     subject: "Seu Google Drive está cheio",
    //     sender: {
    //       name: "Google Storage",
    //       email: "storage@google-drive-support.com",
    //       emailHtml:
    //         '<span class="suspect" data-suspect="drive-remetente">storage@google-drive-support.com</span>',
    //     },
    //     avatarText: "GD",
    //     avatarColor: "#0ea5e9",
    //     time: "04:21",
    //     to: "você",
    //     meta: "para mim",
    //     tags: ["Cloud"],
    //     bodyHtml: `
    //       <p>Sua conta excedeu o limite e será bloqueada.</p>
    //       <p>Amplie agora clicando em <span class="suspect" data-suspect="plano-falso">https://google-drive-support.com/upgrade</span> e informe cartão.</p>
    //     `,
    //   },
    //   suspiciousElements: [
    //     {
    //       id: "drive-remetente",
    //       label: "Remetente não oficial",
    //       explanation: "Domínios oficiais terminam em google.com.",
    //     },
    //     {
    //       id: "plano-falso",
    //       label: "Site para roubo de cartão",
    //       explanation: "Pagamentos de armazenamento ocorrem no painel oficial.",
    //     },
    //   ],
    //   feedback: {
    //     phishSummary: "Falso aviso de armazenamento para capturar dados do cartão.",
    //     tips: [
    //       "Verifique espaço em drive.google.com/settings/storage.",
    //       "Nunca informe cartão fora da loja oficial.",
    //     ],
    //   },
    // },
    // {
    //   id: "email-processo-seletivo",
    //   channel: "E-mail",
    //   isPhishing: true,
    //   title: "Processo seletivo falso",
    //   email: {
    //     subject: "Processo seletivo XPTO - teste online",
    //     sender: {
    //       name: "XPTO RH",
    //       email: "recrutamento@xpto-carreiras.co",
    //       emailHtml:
    //         '<span class="suspect" data-suspect="email-rh">recrutamento@xpto-carreiras.co</span>',
    //     },
    //     avatarText: "XR",
    //     avatarColor: "#8b5cf6",
    //     time: "21:55",
    //     to: "Candidato",
    //     meta: "para mim",
    //     tags: ["Emprego"],
    //     bodyHtml: `
    //       <p>Próxima etapa liberada. Realize o teste e anexe RG + comprovante no link abaixo.</p>
    //       <p><span class="suspect" data-suspect="link-rh">https://xpto-carreiras.co/etapa-final</span></p>
    //     `,
    //   },
    //   suspiciousElements: [
    //     {
    //       id: "email-rh",
    //       label: "Domínio duvidoso",
    //       explanation: "Empresas consolidadas usam domínios oficiais (.com.br).",
    //     },
    //     {
    //       id: "link-rh",
    //       label: "Upload suspeito",
    //       explanation: "Formulários externos podem roubar documentos.",
    //     },
    //   ],
    //   feedback: {
    //     phishSummary: "Processo seletivo falsificado coleta documentos.",
    //     tips: [
    //       "Confirme com o RH pelos canais da empresa.",
    //       "Envie documentos apenas via portal oficial.",
    //     ],
    //   },
    // },
    // {
    //   id: "email-safe-comprovante",
    //   channel: "E-mail",
    //   isPhishing: false,
    //   title: "Comprovante real",
    //   email: {
    //     subject: "Comprovante de PIX enviado",
    //     sender: {
    //       name: "Banco Lunar",
    //       email: "comprovantes@bancolunar.com.br",
    //     },
    //     avatarText: "BL",
    //     avatarColor: "#38bdf8",
    //     time: "09:21",
    //     to: "João",
    //     meta: "para mim • via TLS",
    //     tags: ["PIX"],
    //     bodyHtml: `
    //       <p>Olá João,</p>
    //       <p>Segue comprovante da transferência realizada hoje às 09h17 para sua chave celular.</p>
    //       <p>Qualquer dúvida fale com sua gerente pelo app.</p>
    //     `,
    //     attachments: ["comprovante-0917.pdf"],
    //   },
    //   suspiciousElements: [],
    //   feedback: {
    //     safeSummary: "E-mail simples, domínio oficial e sem links.",
    //     tips: [
    //       "Verifique se está esperando o comprovante.",
    //       "Prefira abrir anexos em dispositivos confiáveis.",
    //     ],
    //   },
    // },
    // {
    //   id: "email-safe-streaming",
    //   channel: "E-mail",
    //   isPhishing: false,
    //   title: "Aviso legítimo de streaming",
    //   email: {
    //     subject: "Netflix • Confirmamos seu pagamento",
    //     sender: {
    //       name: "Netflix",
    //       email: "info@mailer.netflix.com",
    //     },
    //     avatarText: "N",
    //     avatarColor: "#ef4444",
    //     time: "12:00",
    //     to: "Você",
    //     meta: "para mim",
    //     tags: ["Streaming"],
    //     bodyHtml: `
    //       <p>Olá, recebemos o pagamento da sua assinatura. Nenhuma ação necessária.</p>
    //       <p>Gerencie sua conta acessando netflix.com/account.</p>
    //     `,
    //   },
    //   suspiciousElements: [],
    //   feedback: {
    //     safeSummary: "Mensagem sem pedidos de dados e com domínio legítimo.",
    //     tips: [
    //       "Observe que o link leva ao domínio oficial digitado no corpo.",
    //     ],
    //   },
    // },
    // {
    //   id: "email-safe-comunicado",
    //   channel: "E-mail",
    //   isPhishing: false,
    //   title: "Comunicado oficial do banco",
    //   email: {
    //     subject: "Atualização de tarifas 2025",
    //     sender: {
    //       name: "Banco Horizonte",
    //       email: "comunicacao@bancohorizonte.com.br",
    //     },
    //     avatarText: "BH",
    //     avatarColor: "#0ea5e9",
    //     time: "15:00",
    //     to: "Cliente",
    //     meta: "para mim",
    //     tags: ["Comunicado"],
    //     bodyHtml: `
    //       <p>Prezado cliente,</p>
    //       <p>Divulgamos o novo quadro de tarifas disponível no aplicativo. Nenhuma ação é necessária.</p>
    //       <p>Use o app Banco Horizonte para mais detalhes.</p>
    //     `,
    //     attachments: ["tarifas-2025.pdf"],
    //   },
    //   suspiciousElements: [],
    //   feedback: {
    //     safeSummary: "Comunicado informativo, sem links externos ou urgência.",
    //     tips: [
    //       "Mensagens oficiais direcionam para o app próprio.",
    //     ],
    //   },
    // },
];
