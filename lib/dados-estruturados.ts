import { site } from './site';

/** Dados estruturados (schema.org) lidos pelo Google e por buscadores de IA. */
export function dadosEstruturados() {
  const endereco = {
    '@type': 'PostalAddress',
    streetAddress: site.endereco.rua,
    addressLocality: site.endereco.cidade,
    addressRegion: site.endereco.estado,
    addressCountry: site.endereco.pais,
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['VeterinaryCare', 'LocalBusiness'],
        '@id': `${site.url}/#clinica`,
        name: site.nome,
        description: site.descricao,
        url: site.url,
        logo: site.logo,
        image: site.logo,
        telephone: site.telefone,
        email: site.email,
        address: { ...endereco, addressLocality: `${site.endereco.bairro}, ${site.endereco.cidade}` },
        hasMap: 'https://www.google.com/maps?q=Rua+Nova+Cidade,+365,+Vila+Ol%C3%ADmpia,+S%C3%A3o+Paulo',
        areaServed: { '@type': 'City', name: 'São Paulo' },
        openingHoursSpecification: site.horario.map((h) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: h.dias.map((d) => `https://schema.org/${d}`),
          opens: h.abre,
          closes: h.fecha,
        })),
        sameAs: [site.instagram, site.facebook],
        contactPoint: [
          { '@type': 'ContactPoint', telephone: site.telefone, contactType: 'customer service', availableLanguage: 'pt-BR' },
          { '@type': 'ContactPoint', telephone: site.whatsapp, contactType: 'customer service', availableLanguage: 'pt-BR', description: 'WhatsApp' },
        ],
        employee: { '@id': `${site.url}/#dra-tamires` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Serviços',
          itemListElement: site.servicos.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s } })),
        },
      },
      {
        '@type': 'Person',
        '@id': `${site.url}/#dra-tamires`,
        name: site.veterinaria.nome,
        jobTitle: 'Médica veterinária dermatologista',
        identifier: site.veterinaria.registro,
        alumniOf: ['Universidade de Santo Amaro (UNISA)', 'FMVZ-USP'],
        worksFor: { '@id': `${site.url}/#clinica` },
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#site`,
        url: site.url,
        name: site.nome,
        inLanguage: 'pt-BR',
        publisher: { '@id': `${site.url}/#clinica` },
      },
    ],
  };
}
