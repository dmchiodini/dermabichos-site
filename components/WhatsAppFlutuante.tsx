export default function WhatsAppFlutuante() {
  return (
    <>
      {/* Instagram flutuante: só aparece no mobile, no lugar do botão do header */}
      <a className="ig-flutuante" href="https://www.instagram.com/dermabichos" target="_blank" rel="noopener"
        data-ig="flutuante" aria-label="Seguir a Dermabichos no Instagram"><svg aria-hidden="true">
          <use href="#i-ig" />
        </svg></a>
      <a className="wa-flutuante" id="barra"
        href="https://api.whatsapp.com/send?phone=5511951284166&text=Ol%C3%A1%2C%20Dermabichos!" target="_blank"
        rel="noopener" aria-label="Conversar com a Dermabichos pelo WhatsApp"><svg aria-hidden="true">
          <use href="#i-wa" />
        </svg></a>
    </>
  );
}
