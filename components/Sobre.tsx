import Image from 'next/image';
import { site } from '@/lib/site';
import recepcao from '@/public/img/recepcao.webp';
import consultorio from '@/public/img/consultorio.webp';
import caoEGato from '@/public/img/cao-e-gato.webp';
import salaDeEspera from '@/public/img/sala-de-espera.webp';
import salaBanhoTosa from '@/public/img/sala-banho-tosa.webp';
import creche from '@/public/img/creche.webp';
import areaDeDescanso from '@/public/img/area-de-descanso.webp';
import petShop from '@/public/img/pet-shop.webp';

const slides = [
  { src: salaDeEspera, alt: 'Sala de espera com sofás e recepção', legenda: 'Sala de espera' },
  { src: consultorio, alt: 'Consultório com mesa de atendimento', legenda: 'Consultório' },
  { src: salaBanhoTosa, alt: 'Sala de banho e tosa', legenda: 'Banho e tosa' },
  { src: creche, alt: 'Espaço da creche com grama e brinquedos', legenda: 'Creche dos Baixinhos' },
  { src: areaDeDescanso, alt: 'Baias de descanso iluminadas', legenda: 'Área de descanso' },
  { src: petShop, alt: 'Pet shop com vitrine de produtos', legenda: 'Pet shop e farmácia' },
];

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
            <figure className="a rv-img"><Image data-par-img src={recepcao}
                alt="Recepção da Dermabichos com parede verde e logotipo" sizes="(max-width: 900px) 55vw, 320px" /></figure>
            <figure className="b rv-img"><Image data-par-img src={consultorio}
                alt="Consultório da clínica" sizes="(max-width: 900px) 45vw, 270px" /></figure>
            <figure className="c rv-img"><Image src={caoEGato}
                alt="Cão e gato juntos" sizes="(max-width: 900px) 45vw, 270px" /></figure>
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
            {slides.map((s) => (
              <figure className="slide" key={s.legenda}>
                {/* eager: slides fora da área visível do carrossel não seriam carregados pelo lazy loading */}
                <Image src={s.src} alt={s.alt} loading="eager" fetchPriority="low"
                  sizes="(max-width: 900px) 80vw, (max-width: 1187px) 64vw, 760px" />
                <figcaption><b>{s.legenda}</b></figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="wrap carr-base">
          <button type="button" className="carr-pausa" id="carrPausa" aria-pressed="false"
            aria-label="Pausar a troca automática de fotos">
            <svg aria-hidden="true"><use href="#i-pausa" /></svg>
          </button>
          <span className="carr-num" id="carrNum" aria-live="polite">01 / 06</span>
          <div className="segs" id="segs"></div>
          <div className="galeria-ctrl">
            <button type="button" id="galAnt" aria-label="Foto anterior"><svg aria-hidden="true" style={{ transform: 'scaleX(-1)' }}>
                <use href="#i-seta" />
              </svg></button>
            <button type="button" id="galProx" aria-label="Próxima foto"><svg aria-hidden="true">
                <use href="#i-seta" />
              </svg></button>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: '22px' }}>
          <a className="link-ig rv" href={site.instagram} target="_blank" rel="noopener"
            data-ig="ambiente"><svg aria-hidden="true">
              <use href="#i-ig" />
            </svg>Mais do nosso dia a dia em {site.instagramUsuario}</a>
        </div>
      </div>
    </section>
  );
}
