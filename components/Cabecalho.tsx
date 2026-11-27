import Image from 'next/image';
import { site } from '@/lib/site';
import logo from '@/public/img/dermabichos-logo.svg';

export default function Cabecalho() {
  return (
    <header id="header">
      <nav className="nav" aria-label="Principal">
        <a className="logo" href="#topo" aria-label="Dermabichos, início">
          <Image src={logo} alt="Dermabichos" />
        </a>
        <ul id="menuLinks">
          <li><a href="#sobre">Sobre a clínica</a></li>
          <li><a href="#dra">Dra. Tamires</a></li>
          <li><a href="#servicos">Serviços</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
        <div className="nav-acoes">
          <a className="btn btn-ig" href={site.instagram} target="_blank" rel="noopener" data-ig="header">
            <svg aria-hidden="true"><use href="#i-ig" /></svg>
            <span>Siga no Instagram</span>
          </a>
          <button type="button" className="menu-btn" id="menuBtn" aria-label="Abrir menu" aria-expanded="false"
            aria-controls="menuLinks"><span></span><span></span><span></span></button>
        </div>
      </nav>
    </header>
  );
}
