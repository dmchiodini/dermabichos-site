import { site, whatsappOla } from '@/lib/site';

export default function WhatsAppFlutuante() {
  return (
    <>
      {/* Instagram flutuante: só aparece no mobile, no lugar do botão do header */}
      <a className="ig-flutuante" href={site.instagram} target="_blank" rel="noopener"
        data-ig="flutuante" aria-label="Seguir a Dermabichos no Instagram"><svg aria-hidden="true">
          <use href="#i-ig" />
        </svg></a>
      <a className="wa-flutuante" id="barra" href={whatsappOla} target="_blank"
        rel="noopener" aria-label="Conversar com a Dermabichos pelo WhatsApp"><svg aria-hidden="true">
          <use href="#i-wa" />
        </svg></a>
    </>
  );
}
