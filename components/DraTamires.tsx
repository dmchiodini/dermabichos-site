import Image from 'next/image';
import { site } from '@/lib/site';
import draTamires from '@/public/img/dra-tamires.webp';

export default function DraTamires() {
  // DRA. TAMIRES
  return (
    <section className="dra" id="dra">
      <div className="wrap dra-grid">
        <div className="dra-foto">
          <figure className="rv-img"><Image data-par-img src={draTamires}
              alt="Dra. Tamires Andrade Ferreira com dois cães no colo" sizes="(max-width: 900px) 90vw, 480px" /></figure>
          <div className="dra-selo rv d2"><b>M.V. Tamires Andrade Ferreira</b>{site.veterinaria.registro}</div>
        </div>
        <div>
          <span className="secao-nome rv">Dra. Tamires</span>
          <h2 className="rv d1">A paixão pelos animais vem desde a infância</h2>
          <blockquote className="rv d2 citacao-pw" id="citacao">A felicidade no rosto dos responsáveis, quando retornavam
            com os
            animais igualmente felizes por estarem livres de coceiras, feridas ou dores, valia todo o esforço.
          </blockquote>
          <p className="txt rv d3">Depois de trabalhar em clínicas veterinárias e no setor de Dermatologia Veterinária do
            HOVET-USP, a Dra. Tamires sentiu falta de um serviço diferenciado, que cuidasse da pele dos animais assim
            como já existe para os humanos. Assim surgiu a Dermabichos, um local dedicado ao cuidado da pele dos
            animais, desde o banho até a parte especializada.</p>
          {/* a linha de progresso é desenhada pelo ::after da lista */}
          <ol className="linha-tempo rv" id="linhaTempo">
            <li><time dateTime="2012">2012</time>Graduação em Medicina Veterinária pela UNISA</li>
            <li><time dateTime="2013">2013</time>Curso de Medicina Intensiva CETAC e sócia efetiva da Sociedade Brasileira de
              Dermatologia Veterinária</li>
            <li><time dateTime="2015">2015</time>Especialização em Dermatologia Veterinária pela FMVZ-USP</li>
            <li><span className="ano">Sempre</span>Frequência em palestras e congressos de atualização clínica e dermatologia
              veterinária</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
