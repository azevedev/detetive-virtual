const messages = [
  // --- PHISHING (GOLPES) ---
  {
    id: "wa-phish-pix",
    channel: "WhatsApp",
    isPhishing: true,
    title: "Erro no cadastro PIX",
    whatsapp: {
      contact: "Suporte PIX",
      status: "digitando...",
      time: "08:15",
      avatar: { text: "PX", color: "#f97316" },
      tags: ["Alerta", "PIX"],
      messages: [
        {
          from: "other",
          html: `<span class="false-positive" data-false-positive="wa-phish-pix-cumprimento">Bom dia!</span> Identificamos um <span class="suspect" data-suspect="wa-phish-pix-erro">erro na sua chave PIX</span>.`,
        },
        {
          from: "other",
          html: `Para evitar o bloqueio, acesse <span class="suspect" data-suspect="wa-phish-pix-link">pix-atualiza.app/br</span> e <span class="false-positive" data-false-positive="wa-phish-pix-valide">valide seus dados</span>.`,
        },
      ],
    },
    suspiciousElements: [
      {
        id: "wa-phish-pix-erro",
        label: "Senso de urgência falso",
        explanation: "O banco avisa sobre erros no próprio aplicativo, não via chat.",
      },
      {
        id: "wa-phish-pix-link",
        label: "Link externo",
        explanation: "Endereços oficiais nunca usam domínios genéricos como '.app' ou '.net'.",
      },
    ],
    falsePositives: [
      {
        id: "wa-phish-pix-cumprimento",
        label: "Cumprimento normal",
        explanation: "Um simples 'Bom dia!' não é suspeito, mas está sendo usado para dar credibilidade ao golpe.",
      },
      {
        id: "wa-phish-pix-valide",
        label: "Instrução aparentemente legítima",
        explanation: "A frase 'valide seus dados' soa oficial, mas está acompanhando um link suspeito.",
      },
    ],
    feedback: {
      phishSummary: "Golpe clássico de atualização cadastral falsa.",
      tips: ["Nunca clique em links de suporte via WhatsApp."],
    },
  },
  {
    id: "wa-phish-emprego",
    channel: "WhatsApp",
    isPhishing: true,
    title: "Vaga de Emprego",
    whatsapp: {
      contact: "Recrutadora RH",
      status: "online",
      time: "14:30",
      avatar: { text: "RH", color: "#a855f7" },
      tags: ["Oportunidade"],
      messages: [
        {
          from: "other",
          html: `<span class="false-positive" data-false-positive="wa-phish-emprego-cumprimento">Olá!</span> Selecionamos seu perfil para <span class="suspect" data-suspect="wa-phish-emprego-salario">vaga home office de R$ 4.500</span> sem entrevista.`,
        },
        {
          from: "other",
          html: `Pague apenas a <span class="suspect" data-suspect="wa-phish-emprego-taxa">taxa de inscrição de R$ 50</span> para <span class="false-positive" data-false-positive="wa-phish-emprego-comecar">começar hoje</span>.`,
        },
      ],
    },
    suspiciousElements: [
      {
        id: "wa-phish-emprego-salario",
        label: "Salário incompatível/Fácil",
        explanation: "Promessas de alto ganho sem processo seletivo são iscas.",
      },
      {
        id: "wa-phish-emprego-taxa",
        label: "Cobrança para trabalhar",
        explanation: "Nenhuma empresa séria cobra do candidato para participar.",
      },
    ],
    falsePositives: [
      {
        id: "wa-phish-emprego-cumprimento",
        label: "Cumprimento educado",
        explanation: "Um simples 'Olá!' não é suspeito, mas está sendo usado para criar confiança falsa.",
      },
      {
        id: "wa-phish-emprego-comecar",
        label: "Promessa de início rápido",
        explanation: "A frase 'começar hoje' parece positiva, mas está acompanhando uma cobrança suspeita.",
      },
    ],
    feedback: {
      phishSummary: "Falsa oferta de emprego visando roubar dinheiro da 'taxa'.",
      tips: ["Desconfie de contratações imediatas via mensagem."],
    },
  },
  {
    id: "wa-phish-banco",
    channel: "WhatsApp",
    isPhishing: true,
    title: "Acesso Suspeito",
    whatsapp: {
      contact: "Segurança Banco",
      status: "online",
      time: "09:12",
      avatar: { text: "SB", color: "#ef4444" },
      tags: ["Segurança"],
      messages: [
        {
          from: "other",
          html: `⚠️ <span class="suspect" data-suspect="wa-phish-banco-urgencia">BLOQUEIO IMEDIATO</span>: <span class="false-positive" data-false-positive="wa-phish-banco-tentativa">Tentativa de acesso em outro estado</span>.`,
        },
        {
          from: "other",
          html: `<span class="false-positive" data-false-positive="wa-phish-banco-confirme">Confirme sua senha e token</span> no link: <span class="suspect" data-suspect="wa-phish-banco-link-fake">banco-seguro-web.com/validar</span>`,
        },
      ],
    },
    suspiciousElements: [
      {
        id: "wa-phish-banco-urgencia",
        label: "Terror psicológico",
        explanation: "Uso de caixa alta e ameaça de bloqueio para causar pânico.",
      },
      {
        id: "wa-phish-banco-link-fake",
        label: "Site falso",
        explanation: "O banco nunca pede senha ou token através de links.",
      },
    ],
    falsePositives: [
      {
        id: "wa-phish-banco-tentativa",
        label: "Informação aparentemente legítima",
        explanation: "A frase 'tentativa de acesso em outro estado' parece uma informação real de segurança, mas está sendo usada para criar urgência falsa.",
      },
      {
        id: "wa-phish-banco-confirme",
        label: "Instrução que parece oficial",
        explanation: "A palavra 'confirme' soa como uma ação normal de segurança, mas está acompanhando um link suspeito.",
      },
    ],
    feedback: {
      phishSummary: "Tenta roubar credenciais simulando uma falha de segurança.",
      tips: ["Abra o app do banco para verificar notificações reais."],
    },
  },
  {
    id: "email-phish-correios",
    channel: "E-mail",
    isPhishing: true,
    title: "Taxa de Entrega",
    email: {
      subject: "Seu pacote foi retido na alfândega",
      sender: {
        name: "Logística Express",
        email: "rastreio@logistica-br-express.com",
        emailHtml: '<span class="suspect" data-suspect="email-phish-correios-remetente">rastreio@logistica-br-express.com</span>',
      },
      avatarText: "LE",
      avatarColor: "#facc15",
      time: "11:00",
      meta: "para mim",
      tags: ["Entrega"],
      bodyHtml: `
        <p>Olá,</p>
        <p>Informamos que <span class="false-positive" data-false-positive="email-phish-correios-pedido">seu pedido está parado</span> na alfândega brasileira.</p>
        <div style="background: rgba(255,170,0,0.15); border-left: 4px solid #ffaa00; padding: 18px; margin: 20px 0; border-radius: 4px;">
          <p style="margin: 0 0 10px 0;"><strong style="color: #ffaa00;">⚠️ AÇÃO NECESSÁRIA</strong></p>
          <p style="margin: 0;">É necessário pagar a <span class="suspect" data-suspect="email-phish-correios-taxa">taxa alfandegária</span> de <strong>R$ 47,90</strong> para liberar sua encomenda.</p>
        </div>
        <p>Para realizar o pagamento, acesse nosso portal seguro:</p>
        <div style="background: rgba(138,180,248,0.1); border: 1px solid rgba(138,180,248,0.3); padding: 15px; margin: 15px 0; border-radius: 4px; text-align: center;">
          <p style="margin: 0 0 10px 0; font-size: 0.9rem; color: #94a3b8;">Clique no link abaixo para pagar:</p>
          <p style="margin: 0;"><span class="suspect" data-suspect="email-phish-correios-link" style="color: #8ab4f8; text-decoration: underline; font-weight: 600;">pagamento-rastreio.net</span></p>
        </div>
        <p>Após o pagamento, você poderá <span class="false-positive" data-false-positive="email-phish-correios-emitir">emitir o PIX</span> e sua encomenda será liberada em até 24 horas.</p>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 25px 0;">
        <p style="margin: 0; font-size: 0.9rem; color: #94a3b8;">Atenciosamente,<br><strong>Equipe Logística Express</strong><br>Central de Atendimento</p>
      `,
      attachments: ["Guia_Pagamento_Taxa.pdf"],
    },
    suspiciousElements: [
      {
        id: "email-phish-correios-remetente",
        label: "Remetente não oficial",
        explanation: "Empresas oficiais (Correios, transportadoras) usam domínios próprios.",
      },
      {
        id: "email-phish-correios-taxa",
        label: "Taxa Suspeita",
        explanation: "Golpistas podem usar de taxas reais para tentar te enganar.",
      },
      {
        id: "email-phish-correios-link",
        label: "Link genérico",
        explanation: "Pagamentos de taxas devem ser feitos no site oficial da transportadora.",
      },
      {
        id: "email-phish-correios-attachment-0",
        label: "Anexo suspeito",
        explanation: "Golpistas podem enviar PDFs falsos para parecerem legítimos. Sempre verifique o remetente antes de abrir anexos.",
      },
    ],
    falsePositives: [
      {
        id: "email-phish-correios-pedido",
        label: "Informação sobre pedido",
        explanation: "A frase 'Seu pedido está parado' parece uma informação legítima, mas está sendo usada para criar urgência falsa.",
      },
      {
        id: "email-phish-correios-emitir",
        label: "Ação aparentemente normal",
        explanation: "A frase 'emitir o PIX' soa como uma ação legítima, mas está acompanhando um link suspeito.",
      },
    ],
    feedback: {
      phishSummary: "Golpe da taxa de entrega falsa.",
      tips: ["Confira o código de rastreio no site oficial dos Correios."],
    },
  },
  {
    id: "email-phish-streaming",
    channel: "E-mail",
    isPhishing: true,
    title: "Assinatura Suspensa",
    email: {
      subject: "Sua assinatura foi cancelada",
      sender: {
        name: "Serviço de Streaming",
        email: "suporte@netflix-pagamentos-br.com",
        emailHtml: '<span class="suspect" data-suspect="email-phish-streaming-email-fake">suporte@netflix-pagamentos-br.com</span>',
      },
      avatarText: "N",
      avatarColor: "#ef4444",
      time: "18:45",
      meta: "Urgente",
      tags: ["Assinatura"],
      bodyHtml: `
        <p>Olá,</p>
        <p>Identificamos um problema com o método de pagamento da sua conta.</p>
        <div style="background: rgba(239,68,68,0.15); border-left: 4px solid #ef4444; padding: 18px; margin: 20px 0; border-radius: 4px;">
          <h4 style="margin: 0 0 10px 0; color: #ef4444; font-size: 1rem;">🔴 Pagamento Recusado</h4>
          <p style="margin: 0;"><span class="false-positive" data-false-positive="email-phish-streaming-pagamento">Não conseguimos processar seu pagamento</span> na última tentativa de cobrança.</p>
        </div>
        <p><strong>O que isso significa?</strong></p>
        <p>Sua assinatura foi temporariamente suspensa. Para <span class="false-positive" data-false-positive="email-phish-streaming-historico">não perder seu histórico</span> de visualizações e recomendações personalizadas, atualize seus dados de pagamento imediatamente.</p>
        <div style="background: rgba(138,180,248,0.1); border: 1px solid rgba(138,180,248,0.3); padding: 20px; margin: 20px 0; border-radius: 4px; text-align: center;">
          <p style="margin: 0 0 15px 0; font-weight: 600;">Atualize seu cartão agora:</p>
          <p style="margin: 0;"><span class="suspect" data-suspect="email-phish-streaming-link-roubo" style="color: #8ab4f8; text-decoration: underline; font-size: 1.1rem; font-weight: 600;">www.atualizar-cartao-streaming.com</span></p>
        </div>
        <p style="font-size: 0.9rem; color: #94a3b8;"><em>Este link expira em 24 horas por motivos de segurança.</em></p>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 25px 0;">
        <p style="margin: 0; font-size: 0.9rem; color: #94a3b8;">Equipe de Suporte<br><strong>Serviço de Streaming</strong></p>
      `,
      attachments: ["Atualizacao_Cartao_Urgente.zip"],
    },
    suspiciousElements: [
      {
        id: "email-phish-streaming-email-fake",
        label: "Domínio longo/confuso",
        explanation: "O domínio oficial é apenas 'netflix.com' ou 'mailer.netflix.com'.",
      },
      {
        id: "email-phish-streaming-link-roubo",
        label: "Coleta de cartão",
        explanation: "O link leva a um formulário falso para clonar cartão.",
      },
      {
        id: "email-phish-streaming-attachment-0",
        label: "Anexo ZIP suspeito",
        explanation: "Arquivos ZIP em e-mails de 'atualização' podem conter malware. Empresas legítimas não enviam atualizações por e-mail.",
      },
    ],
    falsePositives: [
      {
        id: "email-phish-streaming-pagamento",
        label: "Problema aparentemente legítimo",
        explanation: "A frase 'Não conseguimos processar seu pagamento' parece uma notificação real, mas está sendo usada para criar urgência falsa.",
      },
      {
        id: "email-phish-streaming-historico",
        label: "Preocupação legítima",
        explanation: "A preocupação com 'não perder seu histórico' parece válida, mas está sendo usada para pressionar o usuário a clicar no link suspeito.",
      },
    ],
    feedback: {
      phishSummary: "E-mail simulando serviço famoso para roubar dados de cartão.",
      tips: ["Verifique sua assinatura direto no app da TV ou celular."],
    },
  },
  {
    id: "email-phish-gov",
    channel: "E-mail",
    isPhishing: true,
    title: "Restituição do Governo",
    email: {
      subject: "Valores a receber liberados",
      sender: {
        name: "Portal Gov.br",
        email: "comunicado@gov-valores.org",
        emailHtml: '<span class="suspect" data-suspect="email-phish-gov-dominio-org">comunicado@gov-valores.org</span>',
      },
      avatarText: "GV",
      avatarColor: "#005c4b",
      time: "07:30",
      meta: "Governo",
      tags: ["Financeiro"],
      bodyHtml: `
        <p>Prezado(a) Cidadão(ã),</p>
        <p>O <strong>Portal Gov.br</strong> identificou valores disponíveis para resgate em sua conta.</p>
        <div style="background: rgba(10,255,96,0.15); border-left: 4px solid #0aff60; padding: 20px; margin: 20px 0; border-radius: 4px;">
          <h4 style="margin: 0 0 15px 0; color: #0aff60; font-size: 1.1rem;">💰 Valores Disponíveis</h4>
          <p style="margin: 0; font-size: 1.3rem; font-weight: 700; color: #0aff60;">Você possui <span class="suspect" data-suspect="email-phish-gov-valor">R$ 2.400,00 esquecidos</span> no banco.</p>
        </div>
        <p><strong>Como resgatar:</strong></p>
        <ol style="margin: 15px 0; padding-left: 25px; line-height: 1.8;">
          <li>Baixe o formulário em anexo</li>
          <li>Preencha todos os campos solicitados</li>
          <li>Para <span class="false-positive" data-false-positive="email-phish-gov-sacar">sacar via PIX</span>, <span class="false-positive" data-false-positive="email-phish-gov-confirme">confirme seus dados bancários</span> no documento</li>
          <li>Envie o formulário preenchido para processamento</li>
        </ol>
        <div style="background: rgba(255,255,255,0.05); padding: 15px; margin: 20px 0; border-radius: 4px; border: 1px solid rgba(255,255,255,0.1);">
          <p style="margin: 0; font-size: 0.9rem;"><strong>⚠️ Importante:</strong> Este valor ficará disponível por tempo limitado. Não deixe para depois!</p>
        </div>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 25px 0;">
        <p style="margin: 0; font-size: 0.85rem; color: #94a3b8;">Portal Gov.br - Sistema de Valores a Receber<br>Ministério da Economia</p>
      `,
      attachments: ["Formulario_Resgate.exe"],
    },
    suspiciousElements: [
      {
        id: "email-phish-gov-dominio-org",
        label: "Final .org",
        explanation: "Sites e e-mails do governo brasileiro terminam sempre em .gov.br.",
      },
      {
        id: "email-phish-gov-valor",
        label: "Valor atrativo",
        explanation: "Usar valores altos é uma tática para reduzir o senso crítico.",
      },
      {
        id: "email-phish-gov-attachment-0",
        label: "Anexo Executável",
        explanation: "Arquivos .exe em e-mails são extremamente suspeitos. O governo nunca envia executáveis por e-mail.",
      },
    ],
    falsePositives: [
      {
        id: "email-phish-gov-sacar",
        label: "Ação aparentemente legítima",
        explanation: "A frase 'sacar via PIX' parece uma ação normal, mas está sendo usada para criar falsa legitimidade ao golpe.",
      },
      {
        id: "email-phish-gov-confirme",
        label: "Instrução que parece oficial",
        explanation: "A frase 'confirme seus dados bancários' soa como uma ação de segurança normal, mas está acompanhando um anexo executável suspeito.",
      },
    ],
    feedback: {
      phishSummary: "Golpe dos 'Valores a Receber' usando e-mail falso do governo.",
      tips: ["Consulte valores apenas no site bcb.gov.br."],
    },
  },
  {
    id: "email-phish-cloud",
    channel: "E-mail",
    isPhishing: true,
    title: "Armazenamento Cheio",
    email: {
      subject: "Ação necessária: Você ficou sem espaço",
      sender: {
        name: "Cloud Storage",
        email: "no-reply@cloud-limit-alert.net",
        emailHtml: '<span class="suspect" data-suspect="email-phish-cloud-email-cloud">no-reply@cloud-limit-alert.net</span>',
      },
      avatarText: "CL",
      avatarColor: "#3b82f6",
      time: "03:10",
      meta: "Sistema",
      tags: ["Armazenamento"],
      bodyHtml: `
        <p>Olá,</p>
        <p>Este é um aviso automático do sistema de armazenamento em nuvem.</p>
        <div style="background: rgba(239,68,68,0.15); border-left: 4px solid #ef4444; padding: 18px; margin: 20px 0; border-radius: 4px;">
          <h4 style="margin: 0 0 10px 0; color: #ef4444; font-size: 1rem;">🚨 ALERTA CRÍTICO</h4>
          <p style="margin: 0; font-weight: 600;"><span class="suspect" data-suspect="email-phish-cloud-arquivos">Seus arquivos serão deletados em 24h</span> devido ao limite de armazenamento excedido.</p>
        </div>
        <p>Para evitar a perda permanente de seus dados, você precisa confirmar sua conta imediatamente.</p>
        <div style="background: rgba(10,255,96,0.15); border-left: 4px solid #0aff60; padding: 18px; margin: 20px 0; border-radius: 4px;">
          <h4 style="margin: 0 0 10px 0; color: #0aff60; font-size: 1rem;">🎁 Oferta Especial</h4>
          <p style="margin: 0;"><span class="suspect" data-suspect="email-phish-cloud-ganhe">Ganhe 50GB grátis</span> ao confirmar sua conta agora!</p>
        </div>
        <div style="background: rgba(138,180,248,0.1); border: 1px solid rgba(138,180,248,0.3); padding: 20px; margin: 20px 0; border-radius: 4px; text-align: center;">
          <p style="margin: 0 0 15px 0; font-weight: 600;">Confirme sua conta:</p>
          <p style="margin: 0;"><span class="suspect" data-suspect="email-phish-cloud-link-login" style="color: #8ab4f8; text-decoration: underline; font-size: 1.1rem; font-weight: 600;">cloud-login-seguro.com/bonus</span></p>
        </div>
        <p style="font-size: 0.9rem; color: #94a3b8;"><em>Esta oferta é válida apenas por 24 horas.</em></p>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 25px 0;">
        <p style="margin: 0; font-size: 0.9rem; color: #94a3b8;">Sistema de Notificações<br><strong>Cloud Storage</strong></p>
      `,
      attachments: ["Instalador_Cloud_Seguro.exe", "Termos_Uso.pdf"],
    },
    suspiciousElements: [
      {
        id: "email-phish-cloud-email-cloud",
        label: "Remetente genérico",
        explanation: "Serviços reais (Google, Dropbox) usam seus domínios oficiais.",
      },
      {
        id: "email-phish-cloud-link-login",
        label: "Página de login falsa",
        explanation: "Tentativa de roubar senha do e-mail.",
      },
      {
        id: "email-phish-cloud-arquivos",
        label: "Aviso aparentemente legítimo",
        explanation: "A frase 'Seus arquivos serão deletados em 24h' parece um aviso real de sistema, mas está sendo usada para criar urgência falsa.",
      },
      {
        id: "email-phish-cloud-ganhe",
        label: "Oferta aparentemente positiva",
        explanation: "A frase 'Ganhe 50GB grátis' parece uma oferta legítima, mas está sendo usada como isca para fazer o usuário clicar no link suspeito.",
      },
      {
        id: "email-phish-cloud-attachment-0",
        label: "Instalador executável",
        explanation: "Nunca baixe instaladores de serviços de nuvem por e-mail. Serviços legítimos não enviam instaladores por e-mail.",
      },
    ],
    falsePositives: [
      {
        id: "email-phish-cloud-attachment-1",
        label: "Termos de uso em PDF",
        explanation: "PDFs de termos de uso são comuns em e-mails legítimos. O problema aqui é o contexto: um e-mail de phishing tentando fazer você baixar um instalador executável (.exe) junto com um PDF para parecer mais legítimo.",
      },
    ],
    feedback: {
      phishSummary: "Ameaça de deletar arquivos para forçar login em página falsa.",
      tips: ["Verifique o espaço disponível nas configurações reais da conta."],
    },
  },

  // --- SAFE (MENSAGENS REAIS/SEGURAS) ---
  {
    id: "wa-safe-mae",
    channel: "WhatsApp",
    isPhishing: false,
    title: "Mensagem Familiar",
    whatsapp: {
      contact: "Mãe",
      status: "online",
      time: "10:05",
      avatar: { text: "M", color: "#ec4899" },
      tags: ["Pessoal"],
      messages: [
        {
          from: "other",
          html: "Oi filho, tudo bem? A tia Cida mandou avisar que o almoço de domingo tá confirmado.",
        },
        {
          from: "other",
          html: "Não esquece de levar aquele prato que você comprou.",
        },
      ],
    },
    suspiciousElements: [],
    feedback: {
      safeSummary: "Conversa normal, sem pedidos de dinheiro, links ou urgência.",
      tips: ["Golpes com familiares geralmente pedem dinheiro logo no início."],
    },
  },
  {
    id: "wa-safe-gerente",
    channel: "WhatsApp",
    isPhishing: false,
    title: "Gerente do Banco",
    whatsapp: {
      contact: "Gerente Roberto (Itaú)",
      status: "visto por último hoje",
      time: "11:20",
      avatar: { text: "GR", color: "#f97316" },
      tags: ["Verificado"],
      messages: [
        {
          from: "other",
          html: "Bom dia, Carlos. Tudo certo? Vi que você tentou me ligar.",
        },
        {
          from: "other",
          html: "Estou em reunião agora, mas te retorno pelo telefone fixo da agência em 15 minutos, ok?",
        },
      ],
    },
    suspiciousElements: [],
    feedback: {
      safeSummary: "Gerente legítimo: não pediu dados, não mandou link e marcou contato oficial.",
      tips: ["Gerentes reais preferem resolver pendências por canais oficiais."],
    },
  },
  {
    id: "wa-safe-loja",
    channel: "WhatsApp",
    isPhishing: false,
    title: "Confirmação de Loja",
    whatsapp: {
      contact: "Magalu (Conta Verificada)",
      status: "online",
      time: "16:40",
      avatar: { text: "LU", color: "#3b82f6" },
      tags: ["Oficial"],
      messages: [
        {
          from: "other",
          html: "Opa! Seu pedido #9923 chegou! 📦",
        },
        {
          from: "other",
          html: "Esperamos que goste. Se precisar trocar, acesse 'Meus Pedidos' no nosso app oficial.",
        },
      ],
    },
    suspiciousElements: [],
    feedback: {
      safeSummary: "Aviso informativo. Direciona para o app oficial sem mandar links suspeitos.",
      tips: ["Contas verificadas com selo verde são confiáveis."],
    },
  },
  {
    id: "email-safe-fatura",
    channel: "E-mail",
    isPhishing: false,
    title: "Fatura de Cartão",
    email: {
      subject: "Sua fatura de Novembro fechou",
      sender: {
        name: "Nubank",
        email: "todomundo@nubank.com.br",
      },
      avatarText: "NU",
      avatarColor: "#8b5cf6",
      time: "05:00",
      meta: "Fatura Digital",
      tags: ["Financeiro"],
      bodyHtml: `
        <p>Olá, Fulano.</p>
        <p>Sua fatura de <strong>Novembro</strong> fechou e já está disponível para consulta.</p>
        <div style="background: rgba(139,92,246,0.15); border-left: 4px solid #8b5cf6; padding: 18px; margin: 20px 0; border-radius: 4px;">
          <p style="margin: 0 0 8px 0; font-size: 0.9rem; color: #94a3b8;">Valor da fatura</p>
          <p style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #8b5cf6;">R$ 350,00</p>
          <p style="margin: 8px 0 0 0; font-size: 0.9rem; color: #94a3b8;">Vencimento: <strong>10 de Novembro</strong></p>
        </div>
        <p><strong>Formas de pagamento:</strong></p>
        <ul style="margin: 15px 0; padding-left: 25px; line-height: 1.8;">
          <li>Boleto em PDF (em anexo)</li>
          <li>Pelo app Nubank</li>
          <li>Débito automático (se configurado)</li>
        </ul>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 25px 0;">
        <p style="margin: 0; font-size: 0.85rem; color: #94a3b8;">Nubank S.A. - CNPJ 26.093.537/0001-76<br>Este é um e-mail automático, por favor não responda.</p>
      `,
      attachments: ["fatura_nov.pdf"],
    },
    suspiciousElements: [],
    feedback: {
      safeSummary: "E-mail padrão de fatura. Remetente oficial e anexo PDF esperado.",
      tips: ["Confira sempre se o remetente é o domínio exato do banco (@nubank.com.br)."],
    },
  },
  {
    id: "email-safe-newsletter",
    channel: "E-mail",
    isPhishing: false,
    title: "Newsletter de Tecnologia",
    email: {
      subject: "As novidades da semana no mundo Tech",
      sender: {
        name: "TechNews",
        email: "newsletter@technews.com.br",
      },
      avatarText: "TN",
      avatarColor: "#10b981",
      time: "09:00",
      meta: "Assinatura",
      tags: ["Notícias"],
      bodyHtml: `
        <p>Bom dia!</p>
        <p>Confira as principais notícias desta semana no mundo Tech:</p>
        <div style="background: rgba(255,255,255,0.05); padding: 20px; margin: 20px 0; border-radius: 4px; border: 1px solid rgba(255,255,255,0.1);">
          <h4 style="margin: 0 0 15px 0; font-size: 1.1rem; color: #10b981;">📰 Destaques da Semana</h4>
          <ul style="margin: 0; padding-left: 25px; line-height: 1.8;">
            <li><strong>Novo processador lançado</strong> - Performance 40% superior</li>
            <li><strong>Dicas de segurança cibernética</strong> - Como proteger seus dados</li>
            <li><strong>Lançamentos de smartphones</strong> - Novos modelos chegam ao mercado</li>
          </ul>
        </div>
        <p>Leia as matérias completas em nosso site: <a href="#" style="color: #8ab4f8; text-decoration: underline;">technews.com.br</a></p>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 25px 0;">
        <p style="margin: 0; font-size: 0.85rem; color: #94a3b8;">TechNews - Sua fonte de notícias de tecnologia<br><a href="#" style="color: #8ab4f8; text-decoration: underline; font-size: 0.85rem;">Cancelar inscrição</a> | <a href="#" style="color: #8ab4f8; text-decoration: underline; font-size: 0.85rem;">Gerenciar preferências</a></p>
      `,
    },
    suspiciousElements: [],
    feedback: {
      safeSummary: "Conteúdo informativo solicitado (newsletter).",
      tips: ["Links em newsletters devem levar para o site de notícias conhecido."],
    },
  },
  {
    id: "email-safe-alerta",
    channel: "E-mail",
    isPhishing: false,
    title: "Novo Login Detectado",
    email: {
      subject: "Alerta de segurança: Novo acesso",
      sender: {
        name: "Google",
        email: "no-reply@accounts.google.com",
      },
      avatarText: "G",
      avatarColor: "#ef4444",
      time: "22:15",
      meta: "Segurança",
      tags: ["Alerta"],
      bodyHtml: `
        <p>Olá,</p>
        <p>Detectamos um novo acesso à sua conta Google.</p>
        <div style="background: rgba(239,68,68,0.1); border-left: 4px solid #ef4444; padding: 18px; margin: 20px 0; border-radius: 4px;">
          <p style="margin: 0 0 10px 0;"><strong>Detalhes do acesso:</strong></p>
          <ul style="margin: 0; padding-left: 25px; line-height: 1.8; font-size: 0.95rem;">
            <li><strong>Dispositivo:</strong> Windows</li>
            <li><strong>Localização:</strong> São Paulo, Brasil</li>
            <li><strong>Data e hora:</strong> Hoje, 22:15</li>
          </ul>
        </div>
        <p><strong>Foi você?</strong></p>
        <p>Se sim, você pode ignorar este e-mail com segurança.</p>
        <p>Se não foi você, recomendamos que você:</p>
        <ol style="margin: 15px 0; padding-left: 25px; line-height: 1.8;">
          <li>Acesse sua conta imediatamente</li>
          <li>Altere sua senha</li>
          <li>Revise as atividades recentes da conta</li>
        </ol>
        <div style="background: rgba(255,255,255,0.05); padding: 15px; margin: 20px 0; border-radius: 4px; border: 1px solid rgba(255,255,255,0.1);">
          <p style="margin: 0; font-size: 0.9rem;"><strong>💡 Dica de segurança:</strong> Use senhas fortes e únicas para cada conta.</p>
        </div>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 25px 0;">
        <p style="margin: 0; font-size: 0.85rem; color: #94a3b8;">Google Account<br>Este e-mail foi enviado para notificá-lo sobre mudanças importantes na sua conta Google.<br>Você recebeu esta mensagem porque esta atividade ocorreu na sua conta.</p>
      `,
      attachments: ["Detalhes_Acesso.pdf"],
    },
    suspiciousElements: [],
    falsePositives: [
      {
        id: "email-safe-alerta-attachment-0",
        label: "Relatório de segurança",
        explanation: "E-mails de segurança do Google podem incluir PDFs com detalhes do acesso. Este é um anexo legítimo quando vem de accounts.google.com.",
      },
    ],
    feedback: {
      safeSummary: "Alerta real de segurança. Remetente oficial e não obriga clique em link.",
      tips: ["O Google envia alertas de accounts.google.com."],
    },
  },
  {
    id: "wa-safe-trabalho",
    channel: "WhatsApp",
    isPhishing: false,
    title: "Colega de Trabalho",
    whatsapp: {
      contact: "Juliana (Marketing)",
      status: "online",
      time: "15:00",
      avatar: { text: "JM", color: "#64748b" },
      tags: ["Trabalho"],
      messages: [
        {
          from: "other",
          html: "Oi! Você pode me enviar aquele relatório em PDF?",
        },
        {
          from: "other",
          html: "O cliente vai chegar daqui a pouco e preciso imprimir.",
        },
      ],
    },
    suspiciousElements: [],
    feedback: {
      safeSummary: "Solicitação de trabalho comum em contexto profissional.",
      tips: ["Pedidos de arquivos conhecidos (.pdf, .docx) geralmente são seguros."],
    },
  },
  {
    id: "wa-safe-amigo",
    channel: "WhatsApp",
    isPhishing: false,
    title: "Amigo",
    whatsapp: {
      contact: "Pedro",
      status: "online",
      time: "19:30",
      avatar: { text: "P", color: "#10b981" },
      tags: ["Pessoal"],
      messages: [
        {
          from: "other",
          html: "E aí, cara! Vai no churrasco do João sábado?",
        },
        {
          from: "other",
          html: "Ele disse que vai ter picanha e cerveja gelada.",
        },
      ],
    },
    suspiciousElements: [],
    feedback: {
      safeSummary: "Conversa casual entre amigos, sem pedidos ou urgência.",
      tips: ["Golpes geralmente começam com pedidos de dinheiro ou links suspeitos."],
    },
  },
  {
    id: "email-safe-promocao",
    channel: "E-mail",
    isPhishing: false,
    title: "Promoção de Loja",
    email: {
      subject: "Black Friday: até 50% OFF",
      sender: {
        name: "Americanas",
        email: "promocoes@americanas.com.br",
      },
      avatarText: "AM",
      avatarColor: "#ef4444",
      time: "08:00",
      meta: "Promoção",
      tags: ["Ofertas"],
      bodyHtml: `
        <p>Olá!</p>
        <h3 style="margin: 0 0 20px 0; font-size: 1.5rem; color: #ef4444;">🛍️ Black Friday chegou!</h3>
        <p>Prepare-se para as melhores ofertas do ano!</p>
        <div style="background: rgba(239,68,68,0.15); border-left: 4px solid #ef4444; padding: 20px; margin: 20px 0; border-radius: 4px; text-align: center;">
          <p style="margin: 0; font-size: 1.3rem; font-weight: 700; color: #ef4444;">ATÉ 50% OFF</p>
          <p style="margin: 10px 0 0 0; font-size: 0.95rem;">em milhares de produtos</p>
        </div>
        <p><strong>O que você vai encontrar:</strong></p>
        <ul style="margin: 15px 0; padding-left: 25px; line-height: 1.8;">
          <li>Eletrônicos com super desconto</li>
          <li>Roupas e acessórios em promoção</li>
          <li>Casa e decoração com até 50% OFF</li>
          <li>E muito mais!</li>
        </ul>
        <p>Confira todas as ofertas em: <strong>americanas.com.br</strong></p>
        <p style="font-size: 0.9rem; color: #94a3b8;"><em>Promoção válida enquanto durarem os estoques. Aproveite!</em></p>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 25px 0;">
        <p style="margin: 0; font-size: 0.85rem; color: #94a3b8;">Americanas S.A.<br>Você está recebendo este e-mail porque se inscreveu para receber ofertas e promoções.<br><a href="#" style="color: #8ab4f8; text-decoration: underline; font-size: 0.85rem;">Cancelar inscrição</a> | <a href="#" style="color: #8ab4f8; text-decoration: underline; font-size: 0.85rem;">Gerenciar preferências</a></p>
      `,
      attachments: ["Catalogo_BlackFriday.pdf", "Cupom_Desconto.pdf"],
    },
    suspiciousElements: [],
    falsePositives: [
      {
        id: "email-safe-promocao-attachment-0",
        label: "Catálogo promocional",
        explanation: "Lojas legítimas enviam catálogos em PDF por e-mail durante promoções. Este é um anexo esperado quando você se inscreveu para receber ofertas.",
      },
      {
        id: "email-safe-promocao-attachment-1",
        label: "Cupom de desconto",
        explanation: "Cupons em PDF são comuns em e-mails promocionais de lojas conhecidas. Seguro quando vem do remetente oficial (@americanas.com.br).",
      },
    ],
    feedback: {
      safeSummary: "E-mail promocional legítimo. Remetente oficial (@americanas.com.br) e direciona para site oficial.",
      tips: ["Sempre verifique se o domínio do remetente corresponde ao site oficial da empresa."],
    },
  },
  {
    id: "wa-safe-ifood",
    channel: "WhatsApp",
    isPhishing: false,
    title: "iFood - Pedido Entregue",
    whatsapp: {
      contact: "iFood (Conta Verificada)",
      status: "online",
      time: "12:45",
      avatar: { text: "IF", color: "#ea1d2c" },
      tags: ["Oficial"],
      messages: [
        {
          from: "other",
          html: "Seu pedido #12345 foi entregue! 🍕",
        },
        {
          from: "other",
          html: "Avalie sua experiência no app iFood.",
        },
      ],
    },
    suspiciousElements: [],
    feedback: {
      safeSummary: "Notificação legítima de entrega. Conta verificada e sem links suspeitos.",
      tips: ["Contas verificadas com selo verde são confiáveis."],
    },
  },
  {
    id: "email-safe-recuperacao",
    channel: "E-mail",
    isPhishing: false,
    title: "Recuperação de Senha",
    email: {
      subject: "Redefinição de senha solicitada",
      sender: {
        name: "GitHub",
        email: "noreply@github.com",
      },
      avatarText: "GH",
      avatarColor: "#24292e",
      time: "14:20",
      meta: "Segurança",
      tags: ["Conta"],
      bodyHtml: `
        <p>Olá,</p>
        <p>Recebemos uma solicitação para redefinir a senha da sua conta GitHub.</p>
        <div style="background: rgba(36,41,46,0.3); border-left: 4px solid #24292e; padding: 18px; margin: 20px 0; border-radius: 4px;">
          <p style="margin: 0 0 10px 0;"><strong>O que fazer agora?</strong></p>
          <p style="margin: 0;">Se foi você quem solicitou a redefinição de senha, clique no link abaixo para continuar.</p>
          <p style="margin: 10px 0 0 0; font-size: 0.9rem; color: #94a3b8;"><strong>⚠️ Importante:</strong> Este link expira em <strong>1 hora</strong> por motivos de segurança.</p>
        </div>
        <p><strong>Não foi você?</strong></p>
        <p>Se você não solicitou a redefinição de senha, pode ignorar este e-mail com segurança. Sua senha não será alterada.</p>
        <div style="background: rgba(255,255,255,0.05); padding: 15px; margin: 20px 0; border-radius: 4px; border: 1px solid rgba(255,255,255,0.1);">
          <p style="margin: 0; font-size: 0.9rem;"><strong>🔒 Dica de segurança:</strong> Nunca compartilhe sua senha com ninguém. O GitHub nunca solicitará sua senha por e-mail.</p>
        </div>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 25px 0;">
        <p style="margin: 0; font-size: 0.85rem; color: #94a3b8;">GitHub, Inc.<br>Este é um e-mail automático de segurança. Por favor, não responda.<br>Se você tiver dúvidas, entre em contato através do nosso <a href="#" style="color: #8ab4f8; text-decoration: underline;">suporte</a>.</p>
      `,
      attachments: ["Guia_Seguranca_Conta.pdf"],
    },
    suspiciousElements: [],
    falsePositives: [
      {
        id: "email-safe-recuperacao-attachment-0",
        label: "Guia de segurança",
        explanation: "E-mails de recuperação de senha podem incluir guias de segurança em PDF. Este é um anexo legítimo quando vem do remetente oficial (@github.com).",
      },
    ],
    feedback: {
      safeSummary: "E-mail legítimo de recuperação. Remetente oficial (@github.com) e não cria urgência falsa.",
      tips: ["E-mails de recuperação reais sempre dão a opção de ignorar se não foi você."],
    },
  },
];

// Expose to window for global access
window.messages = messages;