export default function Rodape() {
  return (
    <footer>
      <div className="wrap">
        <div className="rodape">
          <div>
            <img src="https://dermabichos.com.br/wp-content/uploads/2018/10/dermabichos-logo.svg" alt="Dermabichos" />
            <p>Dermatologia e estética animal<br />Vila Olímpia, São Paulo</p>
          </div>
          <div>
            <h4>Navegue</h4>
            <ul>
              <li><a href="#sobre">Sobre a clínica</a></li>
              <li><a href="#dra">Dra. Tamires</a></li>
              <li><a href="#servicos">Serviços</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>
          <div>
            <h4>Acompanhe</h4>
            <div className="redes">
              <a href="https://www.instagram.com/dermabichos" target="_blank" rel="noopener" aria-label="Instagram"
                data-ig="rodape"><svg>
                  <use href="#i-ig" />
                </svg></a>
              <a href="https://www.facebook.com/dermabichos/" target="_blank" rel="noopener" aria-label="Facebook"><svg>
                  <use href="#i-fb" />
                </svg></a>
              <a href="https://api.whatsapp.com/send?phone=5511951284166&text=Ol%C3%A1,%20Dermabichos!" target="_blank"
                rel="noopener" aria-label="WhatsApp"><svg>
                  <use href="#i-wa" />
                </svg></a>
            </div>
          </div>
        </div>
        <div className="copy"><span>© Dermabichos. Todos os direitos reservados.</span><span>Rua Nova Cidade, 365, Vila
            Olímpia, São Paulo, SP</span><span className="credito">Desenvolvido por <b>DMCWeb</b></span></div>
      </div>
    </footer>
  );
}
