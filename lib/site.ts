/** Dados centrais do site. Altere aqui e tudo (SEO, sitemap, llms.txt, dados estruturados) é atualizado. */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://dermabichos.com.br').replace(/\/$/, ''),
  nome: 'Dermabichos',
  titulo: 'Dermabichos | Dermatologia Veterinária e Estética Animal na Vila Olímpia, SP',
  descricao:
    'Clínica veterinária especializada em dermatologia e estética animal na Vila Olímpia, São Paulo. Consultas com a Dra. Tamires, banho e tosa, clínica geral, pet shop e creche.',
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
  logo: 'https://dermabichos.com.br/wp-content/uploads/2018/10/dermabichos-logo.svg',
  telefone: '+55 11 3044-3802',
  whatsapp: '+55 11 95128-4166',
  whatsappLink: 'https://api.whatsapp.com/send?phone=5511951284166',
  email: 'contato@dermabichos.com.br',
  endereco: {
    rua: 'Rua Nova Cidade, 365',
    bairro: 'Vila Olímpia',
    cidade: 'São Paulo',
    estado: 'SP',
    pais: 'BR',
  },
  /** Horário de funcionamento. Domingo fechado. */
  horario: [
    { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], rotulo: 'Segunda a sexta', abre: '09:00', fecha: '18:00' },
    { dias: ['Saturday'], rotulo: 'Sábado', abre: '09:00', fecha: '15:00' },
  ],
  instagram: 'https://www.instagram.com/dermabichos',
  facebook: 'https://www.facebook.com/dermabichos/',
  veterinaria: {
    nome: 'Dra. Tamires Andrade Ferreira',
    registro: 'CRMV-SP 30437',
  },
  servicos: [
    'Dermatologia veterinária',
    'Banho e tosa',
    'Clínica geral',
    'Pet shop e farmácia',
    'Creche dos Baixinhos (day care)',
  ],
} as const;
