export default function Sobre() {
  // SOBRE A CLÍNICA
  return (
    <section className="sobre" id="sobre">
      <div className="wrap">
        <div className="sobre-grid">
          <div>
            <span className="secao-nome rv">Sobre a clínica</span>
            <h2 className="rv d1">Um lugar feito para cuidar da pele dos animais</h2>
            <p className="muted rv d2">A Dermabichos nasceu da união entre o amor pelos pets e a paixão por saúde e estética
              animal. Com profissionais e parceiros altamente qualificados, atendemos animais e tutores com atendimento
              personalizado e o melhor do mercado.</p>
            <p className="muted rv d3">Queremos que o seu pet se sinta tão amado aqui quanto em casa. Por isso, toda a nossa
              equipe é apaixonada por animais e trata cada um com carinho, dedicação e cuidado.</p>
          </div>
          <div className="colagem">
            <figure className="a rv-img"><img data-par-img loading="lazy"
                src="https://dermabichos.com.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-12.06.37.jpeg"
                alt="Recepção da Dermabichos com parede verde e logotipo" /></figure>
            <figure className="b rv-img"><img data-par-img loading="lazy"
                src="https://dermabichos.com.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-10.27.45-scaled.jpeg"
                alt="Consultório da clínica" /></figure>
            <figure className="c rv-img"><img loading="lazy"
                src="https://dermabichos.com.br/wp-content/uploads/2022/05/banner-home-fundo-5.jpg"
                alt="Cão e gato juntos" /></figure>
          </div>
        </div>
      </div>
      <div className="ambiente">
        <div className="wrap ambiente-head">
          <div className="rv">
            <h3>Nosso ambiente</h3>
            <p className="muted" style={{ marginTop: '8px' }}>Todas as dependências, da sala de espera aos consultórios, foram
              desenvolvidas para que o seu bichinho fique o mais confortável possível e se sinta em casa.</p>
          </div>
        </div>
        <div className="carrossel rv d1" id="carrossel" tabIndex={0} role="region" aria-roledescription="carrossel"
          aria-label="Fotos do ambiente da clínica. Use as setas do teclado para navegar.">
          <div className="trilho" id="trilho">
            <figure className="slide"><img
                src="https://dermabichos.com.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-10.27.46-2-scaled.jpeg"
                alt="Sala de espera com sofás e recepção" />
              <figcaption><b>Sala de espera</b></figcaption>
            </figure>
            <figure className="slide"><img
                src="https://dermabichos.com.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-10.27.45-scaled.jpeg"
                alt="Consultório com mesa de atendimento" />
              <figcaption><b>Consultório</b></figcaption>
            </figure>
            <figure className="slide"><img
                src="https://dermabichos.com.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-11.58.56-1.jpeg"
                alt="Sala de banho e tosa" />
              <figcaption><b>Banho e tosa</b></figcaption>
            </figure>
            <figure className="slide"><img
                src="https://dermabichos.com.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-10.27.47-scaled.jpeg"
                alt="Espaço da creche com grama e brinquedos" />
              <figcaption><b>Creche dos Baixinhos</b></figcaption>
            </figure>
            <figure className="slide"><img
                src="https://dermabichos.com.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-10.27.46-1-scaled.jpeg"
                alt="Baias de descanso iluminadas" />
              <figcaption><b>Área de descanso</b></figcaption>
            </figure>
            <figure className="slide"><img src="https://dermabichos.com.br/wp-content/uploads/2021/01/banho-tosa.jpg"
                alt="Pet shop com vitrine de produtos" />
              <figcaption><b>Pet shop e farmácia</b></figcaption>
            </figure>
          </div>
        </div>
        <div className="wrap carr-base">
          <span className="carr-num" id="carrNum" aria-live="polite">01 / 06</span>
          <div className="segs" id="segs"></div>
          <div className="galeria-ctrl">
            <button type="button" id="galAnt" aria-label="Foto anterior"><svg style={{ transform: 'scaleX(-1)' }}>
                <use href="#i-seta" />
              </svg></button>
            <button type="button" id="galProx" aria-label="Próxima foto"><svg>
                <use href="#i-seta" />
              </svg></button>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: '22px' }}>
          <a className="link-ig rv" href="https://www.instagram.com/dermabichos" target="_blank" rel="noopener"
            data-ig="ambiente"><svg>
              <use href="#i-ig" />
            </svg>Mais do nosso dia a dia em @dermabichos</a>
        </div>
      </div>
    </section>
  );
}
