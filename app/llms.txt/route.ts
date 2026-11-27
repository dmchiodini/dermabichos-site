import { site } from '@/lib/site';

/**
 * /llms.txt: resumo do site em texto simples para assistentes de IA
 * (ChatGPT, Claude, Perplexity, Gemini...). Padrão proposto em https://llmstxt.org
 */
export const dynamic = 'force-static';

export function GET() {
  const e = site.endereco;
  const texto = `# ${site.nome}

> Clínica veterinária especializada em dermatologia e estética animal (cães e gatos), na ${e.bairro}, ${e.cidade} - ${e.estado}. Fundada pela ${site.veterinaria.nome} (${site.veterinaria.registro}), especialista em Dermatologia Veterinária pela FMVZ-USP.

## Contato

- Endereço: ${e.rua}, ${e.bairro}, ${e.cidade} - ${e.estado}, CEP ${e.cep}
- Horário: ${site.horario.map((h) => `${h.rotulo.toLowerCase()}, das ${h.abre} às ${h.fecha}`).join('; ')}. Fechado aos domingos.
- Telefone: ${site.telefone}
- WhatsApp: ${site.whatsapp} (${site.whatsappLink})
- E-mail: ${site.email}
- Instagram: ${site.instagram}
- Facebook: ${site.facebook}
- Site: ${site.url}/

## Serviços

- [Dermatologia veterinária](${site.url}/#servicos): consulta especializada que investiga o histórico do pet e usa os exames certos para um diagnóstico preciso. Exames: videotoscópio (câmera com aumento de 400x para pele e ouvidos), luz de Wood (triagem de fungos e descamação), citologia de pele, citologia de cerúmen, parasitológico cutâneo (sarnas), tricografia (pelagem), teste alérgico (alergias ambientais ou alimentares) e laboratórios parceiros.
- [Banho e tosa](${site.url}/#servicos): atendimento com checklist, produtos com extratos naturais amazônicos, xampu de face que não agride os olhos, toalhas esterilizadas, algodão hidrofóbico nos ouvidos, banho terapêutico seguindo protocolo veterinário, tosa na máquina ou tesoura, escovação dentária. O tutor é avisado se algo for encontrado durante o banho.
- [Clínica geral](${site.url}/#servicos): atendimento clínico geral, vacinação importada, microchip BackHome Bioglass e atestado de viagem. Casos específicos são encaminhados a parceiros.
- [Pet shop e farmácia](${site.url}/#servicos): ambiente climatizado, ajuda na escolha da ração, antipulgas e brinquedos.
- [Creche dos Baixinhos (day care)](${site.url}/#servicos): creche para até 15 cães de pequeno porte (até 10 kg, sob avaliação), com atividades e brincadeiras.

## Sobre a Dra. Tamires

- 2012: graduação em Medicina Veterinária pela UNISA
- 2013: curso de Medicina Intensiva CETAC; sócia efetiva da Sociedade Brasileira de Dermatologia Veterinária
- 2015: especialização em Dermatologia Veterinária pela FMVZ-USP
- Atuou no setor de Dermatologia Veterinária do HOVET-USP antes de fundar a Dermabichos.

## Páginas

- [Página inicial](${site.url}/): apresentação, a clínica, a Dra. Tamires, serviços e contato
- [Sobre a clínica](${site.url}/#sobre)
- [Dra. Tamires](${site.url}/#dra)
- [Serviços](${site.url}/#servicos)
- [Contato](${site.url}/#contato)
`;
  return new Response(texto, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
