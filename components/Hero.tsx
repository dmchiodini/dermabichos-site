export default function Hero() {
  return (
    <>
      {/* HERO */}
      <section className="hero" aria-label="Apresentação">
        <div className="wrap hero-conteudo">
          <h1 className="hero-titulo">
            <span className="linha l1" data-split>A pele do seu pet,</span>
            <span className="linha l2" data-split>vista de perto.</span>
          </h1>
          <div className="hero-base">
            <p>Cuidados dermatológicos completos para o bem-estar do seu pet em todas as etapas.</p>
            <div className="ctas">
              <a className="btn btn-primario"
                href="https://api.whatsapp.com/send?phone=5511951284166&text=Ol%C3%A1%2C%20Dermabichos!" target="_blank"
                rel="noopener"><svg>
                  <use href="#i-wa" />
                </svg>Entrar em contato</a>
              <a className="btn btn-ghost" href="#servicos">Conhecer os serviços</a>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="blob" aria-hidden="true"></div>
          <div className="hero-cao" id="heroCao" role="img"
            aria-label="Spitz alemão laranja; ao passar o mouse, uma lente mostra a pele e os pelos ampliados">
            <img id="cao" src="/cao-lupa.png" alt="" decoding="async" />
            <div className="lens" id="lens"><canvas id="lensCanvas"></canvas></div>
          </div>
          <div className="exame">
            <div className="modos" id="modos" role="group" aria-label="Tipo de exame">
              <span className="pilula" aria-hidden="true"></span>
              <button type="button" aria-pressed="true" data-modo="video">Videotoscópio</button>
              <button type="button" aria-pressed="false" data-modo="wood">Luz de Wood</button>
            </div>
            <p className="exame-texto" id="exameTexto">Pequenas lesões na pele vistas com aumento de 400x</p>
          </div>
        </div>
      </section>

      <div className="faixa" aria-hidden="true">
        <div className="trilho-f" data-marquee>
          <span>Dermatologia veterinária <svg>
              <use href="#i-pata" />
            </svg></span><span>Banho e tosa <svg>
              <use href="#i-pata" />
            </svg></span><span>Clínica geral <svg>
              <use href="#i-pata" />
            </svg></span><span>Pet shop e farmácia <svg>
              <use href="#i-pata" />
            </svg></span><span>Day care <svg>
              <use href="#i-pata" />
            </svg></span>
        </div>
      </div>
    </>
  );
}
