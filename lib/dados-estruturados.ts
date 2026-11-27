import { site } from './site';

/** Dados estruturados (schema.org) lidos pelo Google e por buscadores de IA. */
export function dadosEstruturados() {
  const clinica = { '@id': `${site.url}/#clinica` };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['VeterinaryCare', 'LocalBusiness'],
        '@id': clinica['@id'],
        name: site.nome,
        description: site.descricao,
        url: `${site.url}/`,
        logo: site.logo,
        image: [site.foto, site.logo],
        telephone: site.telefone,
        email: site.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${site.endereco.rua}, ${site.endereco.bairro}`,
          addressLocality: site.endereco.cidade,
          addressRegion: site.endereco.estado,
          postalCode: site.endereco.cep,
          addressCountry: site.endereco.pais,
        },
        geo: { '@type': 'GeoCoordinates', latitude: site.geo.latitude, longitude: site.geo.longitude },
        hasMap: site.mapa,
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
          itemListElement: site.servicos.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.nome,
              description: s.descricao,
              provider: clinica,
              areaServed: { '@type': 'City', name: 'São Paulo' },
            },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': `${site.url}/#dra-tamires`,
        name: site.veterinaria.nome,
        jobTitle: 'Médica veterinária dermatologista',
        identifier: site.veterinaria.registro,
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'Universidade de Santo Amaro (UNISA)' },
          { '@type': 'CollegeOrUniversity', name: 'Faculdade de Medicina Veterinária e Zootecnia da USP (FMVZ-USP)' },
        ],
        worksFor: clinica,
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#site`,
        url: `${site.url}/`,
        name: site.nome,
        inLanguage: 'pt-BR',
        publisher: clinica,
      },
    ],
  };
}
