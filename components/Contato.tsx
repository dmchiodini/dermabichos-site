export default function Contato() {
  // CONTATO
  return (
    <section className="contato" id="contato">
      <div className="wrap contato-grid">
        <div>
          <span className="secao-nome rv">Contato</span>
          <h2 className="rv d1">Fale com a Dermabichos</h2>
          <p className="muted rv d2">Para tirar dúvidas ou obter informações, envie uma mensagem. Ou, se preferir, ligue
            para nós.</p>
          <div className="info">
            <div className="rv"><span className="ic"><svg>
                  <use href="#i-pin" />
                </svg></span><span><b>Endereço</b>Rua Nova Cidade, 365, Vila Olímpia, São Paulo, SP</span></div>
            <div className="rv d1"><span className="ic"><svg>
                  <use href="#i-tel" />
                </svg></span><span><b>Telefones</b><a href="tel:+551130443802">(11) 3044-3802</a> ou <a
                  href="https://api.whatsapp.com/send?phone=5511951284166&text=Ol%C3%A1,%20Dermabichos!" target="_blank"
                  rel="noopener">(11) 95128-4166</a></span></div>
            <div className="rv d2"><span className="ic"><svg>
                  <use href="#i-mail" />
                </svg></span><span><b>E-mail</b><a
                  href="mailto:contato@dermabichos.com.br">contato@dermabichos.com.br</a></span></div>
            <div className="rv d3"><span className="ic"><svg>
                  <use href="#i-ig" />
                </svg></span><span><b>Instagram</b><a href="https://www.instagram.com/dermabichos" target="_blank"
                  rel="noopener" data-ig="contato">@dermabichos</a></span></div>
          </div>
        </div>
        <form id="form" className="rv d1" noValidate>
          <h3>Envie uma mensagem</h3>
          <p>Preencha os campos e a mensagem abre pronta no WhatsApp da clínica.</p>
          <div className="duas">
            <div className="campo"><label htmlFor="fNome">Seu nome</label><input id="fNome" autoComplete="name" required /></div>
            <div className="campo"><label htmlFor="fPet">Nome do pet</label><input id="fPet" required /></div>
          </div>
          <div className="duas">
            <div className="campo"><label htmlFor="fEsp">Espécie</label><select id="fEsp">
                <option>Cão</option>
                <option>Gato</option>
                <option>Outro</option>
              </select></div>
            <div className="campo"><label htmlFor="fServ">Assunto</label><select id="fServ">
                <option>Dermatologia veterinária</option>
                <option>Banho e tosa</option>
                <option>Clínica geral</option>
                <option>Pet shop e farmácia</option>
                <option>Day care</option>
                <option>Outro assunto</option>
              </select></div>
          </div>
          <div className="campo"><label htmlFor="fMsg">Mensagem (opcional)</label><textarea id="fMsg"></textarea></div>
          <p className="form-erro" id="fErro" role="alert"></p>
          <button className="btn btn-primario" type="submit"><svg>
              <use href="#i-wa" />
            </svg>Enviar pelo WhatsApp</button>
        </form>
      </div>
      <div className="wrap mapa-wrap">
        <div className="mapa rv-img"><iframe title="Mapa com a localização da Dermabichos" loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Rua+Nova+Cidade,+365,+Vila+Ol%C3%ADmpia,+S%C3%A3o+Paulo&output=embed"></iframe>
        </div>
        <a className="link-ig" style={{ marginTop: '16px' }}
          href="https://www.google.com/maps/dir/?api=1&destination=Rua+Nova+Cidade,+365,+Vila+Ol%C3%ADmpia,+S%C3%A3o+Paulo"
          target="_blank" rel="noopener"><svg>
            <use href="#i-pin" />
          </svg>Como chegar</a>
      </div>
    </section>
  );
}
