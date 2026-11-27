import { Fragment } from 'react';
import Image from 'next/image';
import { whatsappOla } from '@/lib/site';
import caoLupa from '@/public/img/cao-lupa.webp';

/** Linha do título com cada letra em um span (para a entrada letra a letra). */
function Letras({ texto, className }: { texto: string; className: string }) {
  const palavras = texto.split(' ');
  return (
    <span className={className} aria-hidden="true">
      {palavras.map((p, i) => (
        <Fragment key={i}>
          <span className="w">{[...p].map((ch, j) => <span className="c" key={j}>{ch}</span>)}</span>
          {i < palavras.length - 1 && ' '}
        </Fragment>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <>
      {/* HERO */}
      <section className="hero" aria-label="Apresentação">
        <div className="wrap hero-conteudo">
          {/* Título já dividido em letras no servidor: a animação não reescreve o DOM nem desloca o layout */}
          <h1 className="hero-titulo" aria-label="A pele do seu pet, vista de perto.">
            <Letras className="linha l1" texto="A pele do seu pet," />
            <Letras className="linha l2" texto="vista de perto." />
          </h1>
          <div className="hero-base">
            <p>Cuidados dermatológicos completos para o bem-estar do seu pet em todas as etapas.</p>
            <div className="ctas">
              <a className="btn btn-primario" href={whatsappOla} target="_blank" rel="noopener">
                <svg aria-hidden="true"><use href="#i-wa" /></svg>Entrar em contato
              </a>
              <a className="btn btn-ghost" href="#servicos">Conhecer os serviços</a>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="blob" aria-hidden="true"></div>
          <div className="hero-cao" id="heroCao" role="img"
            aria-label="Spitz alemão laranja; ao passar o mouse, uma lente mostra a pele e os pelos ampliados">
            {/* Imagem principal (LCP): pré-carregada e com prioridade alta */}
            <Image id="cao" src={caoLupa} alt="" preload sizes="(max-width: 900px) 78vw, (max-width: 1430px) 42vw, 600px" />
            <div className="lens" id="lens"><canvas id="lensCanvas"></canvas></div>
          </div>
          <div className="exame">
            <div className="modos" id="modos" role="group" aria-label="Tipo de exame">
              <span className="pilula" aria-hidden="true"></span>
              <button type="button" aria-pressed="true" data-modo="video">Videotoscópio</button>
              <button type="button" aria-pressed="false" data-modo="wood">Luz de Wood</button>
            </div>
            <p className="exame-texto" id="exameTexto" aria-live="polite">Pequenas lesões na pele vistas com aumento de 400x</p>
          </div>
        </div>
      </section>

      <div className="faixa" aria-hidden="true">
        <div className="trilho-f" data-marquee>
          <span>Dermatologia veterinária <svg><use href="#i-pata" /></svg></span>
          <span>Banho e tosa <svg><use href="#i-pata" /></svg></span>
          <span>Clínica geral <svg><use href="#i-pata" /></svg></span>
          <span>Pet shop e farmácia <svg><use href="#i-pata" /></svg></span>
          <span>Day care <svg><use href="#i-pata" /></svg></span>
        </div>
      </div>
    </>
  );
}
