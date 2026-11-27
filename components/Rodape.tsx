import Image from 'next/image';
import { site, whatsappOla } from '@/lib/site';
import logo from '@/public/img/dermabichos-logo.svg';

export default function Rodape() {
  return (
    <footer>
      <div className="wrap">
        <div className="rodape">
          <div>
            <Image src={logo} alt="Dermabichos" />
            <p>Dermatologia e estética animal<br />{site.endereco.bairro}, {site.endereco.cidade}</p>
          </div>
          <nav aria-label="Rodapé">
            <h2 className="rodape-titulo">Navegue</h2>
            <ul>
              <li><a href="#sobre">Sobre a clínica</a></li>
              <li><a href="#dra">Dra. Tamires</a></li>
              <li><a href="#servicos">Serviços</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </nav>
          <div>
            <h2 className="rodape-titulo">Acompanhe</h2>
            <div className="redes">
              <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram" data-ig="rodape">
                <svg aria-hidden="true"><use href="#i-ig" /></svg>
              </a>
              <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook">
                <svg aria-hidden="true"><use href="#i-fb" /></svg>
              </a>
              <a href={whatsappOla} target="_blank" rel="noopener" aria-label="WhatsApp">
                <svg aria-hidden="true"><use href="#i-wa" /></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="copy">
          <span>© {site.nome}. Todos os direitos reservados.</span>
          <span>{site.endereco.completo}</span>
          <span className="credito">Desenvolvido por <b>DMCWeb</b></span>
        </div>
      </div>
    </footer>
  );
}
