import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

/** Atualize ao mudar o conteúdo da página (evita "modificado agora" a cada build). */
const ultimaAtualizacao = new Date('2026-11-27');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      lastModified: ultimaAtualizacao,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${site.url}/img/cao-lupa.webp`, site.foto, `${site.url}/img/dra-tamires.webp`],
    },
  ];
}
