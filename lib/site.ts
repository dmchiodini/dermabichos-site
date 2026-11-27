/** Dados centrais do site. Altere aqui e tudo (SEO, sitemap, llms.txt, dados estruturados, componentes) é atualizado. */
const url = (process.env.NEXT_PUBLIC_SITE_URL || 'https://dermabichos.com.br').replace(/\/$/, '');
const numeroWhatsapp = '5511951284166';
const enderecoBusca = 'Rua Nova Cidade, 365, Vila Olímpia, São Paulo, SP, 04547-070';

/** Link do WhatsApp da clínica, com mensagem inicial opcional. */
export function linkWhatsapp(texto?: string) {
  return `https://api.whatsapp.com/send?phone=${numeroWhatsapp}${texto ? `&text=${encodeURIComponent(texto)}` : ''}`;
}

export const site = {
  url,
  nome: 'Dermabichos',
  titulo: 'Dermatologista Veterinário na Vila Olímpia, SP | Dermabichos',
  descricao:
    'Dermatologia veterinária e estética animal na Vila Olímpia, SP. Consultas com a Dra. Tamires, exames de pele e ouvido, banho e tosa, clínica geral e creche.',
  palavrasChave: [
    'dermatologia veterinária',
    'dermatologista veterinário São Paulo',
    'dermatologista para cachorro',
    'dermatologista para gato',
    'clínica veterinária Vila Olímpia',
    'banho e tosa Vila Olímpia',
    'teste alérgico cachorro',
    'otite canina',
    'creche para cachorro pequeno porte',
    'Dermabichos',
  ],
  logo: `${url}/img/dermabichos-logo.svg`,
  /** Foto principal da clínica (usada nos dados estruturados). */
  foto: `${url}/img/recepcao.webp`,
  telefone: '+55 11 3044-3802',
  telefoneExibicao: '(11) 3044-3802',
  telefoneLink: 'tel:+551130443802',
  whatsapp: '+55 11 95128-4166',
  whatsappExibicao: '(11) 95128-4166',
  whatsappLink: linkWhatsapp(),
  email: 'contato@dermabichos.com.br',
  endereco: {
    rua: 'Rua Nova Cidade, 365',
    bairro: 'Vila Olímpia',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '04547-070',
    pais: 'BR',
    /** Linha única, igual em todo o site (rodapé, contato, schema). */
    completo: 'Rua Nova Cidade, 365, Vila Olímpia, São Paulo, SP',
  },
  /** Coordenadas aproximadas (centro da Rua Nova Cidade, OpenStreetMap). Confira com o pin do Google Meu Negócio. */
  geo: { latitude: -23.599, longitude: -46.6805 },
  mapa: `https://www.google.com/maps?q=${encodeURIComponent(enderecoBusca)}`,
  mapaEmbed: `https://www.google.com/maps?q=${encodeURIComponent(enderecoBusca)}&output=embed`,
  comoChegar: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(enderecoBusca)}`,
  /** Horário de funcionamento. Domingo fechado. */
  horario: [
    { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], rotulo: 'Segunda a sexta', abre: '09:00', fecha: '18:00' },
    { dias: ['Saturday'], rotulo: 'Sábado', abre: '09:00', fecha: '15:00' },
  ],
  instagram: 'https://www.instagram.com/dermabichos',
  instagramUsuario: '@dermabichos',
  facebook: 'https://www.facebook.com/dermabichos/',
  veterinaria: {
    nome: 'Dra. Tamires Andrade Ferreira',
    registro: 'CRMV-SP 30437',
  },
  servicos: [
    {
      nome: 'Dermatologia veterinária',
      descricao:
        'Consulta especializada em pele e ouvidos de cães e gatos, com videotoscopia, luz de Wood, citologias, parasitológico, tricografia e teste alérgico.',
    },
    {
      nome: 'Banho e tosa',
      descricao:
        'Banho e tosa com checklist, produtos com extratos naturais, banho terapêutico seguindo protocolo veterinário e escovação dentária.',
    },
    {
      nome: 'Clínica geral',
      descricao: 'Atendimento clínico geral, vacinação importada, microchip e atestado de viagem.',
    },
    {
      nome: 'Pet shop e farmácia',
      descricao: 'Rações, antipulgas, medicamentos e brinquedos, com orientação na escolha.',
    },
    {
      nome: 'Creche dos Baixinhos (day care)',
      descricao: 'Creche para até 15 cães de pequeno porte (até 10 kg, sob avaliação), com atividades e brincadeiras.',
    },
  ],
} as const;

/** Mensagens prontas do WhatsApp usadas nos botões. */
export const whatsappOla = linkWhatsapp('Olá, Dermabichos!');
export const whatsappServicos = linkWhatsapp('Olá, Dermabichos! Gostaria de informações sobre os serviços.');
