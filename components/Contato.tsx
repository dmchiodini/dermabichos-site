import { site, whatsappOla } from '@/lib/site';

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
            <div className="rv"><span className="ic"><svg aria-hidden="true">
                  <use href="#i-pin" />
                </svg></span><span><b>Endereço</b>{site.endereco.completo}, CEP {site.endereco.cep}</span></div>
            <div className="rv d1"><span className="ic"><svg aria-hidden="true">
                  <use href="#i-tel" />
                </svg></span><span><b>Telefones</b><a href={site.telefoneLink}>{site.telefoneExibicao}</a> ou <a
                  href={whatsappOla} target="_blank" rel="noopener">{site.whatsappExibicao}</a></span></div>
            <div className="rv d2"><span className="ic"><svg aria-hidden="true">
                  <use href="#i-mail" />
                </svg></span><span><b>E-mail</b><a
                  href={`mailto:${site.email}`}>{site.email}</a></span></div>
            <div className="rv d3"><span className="ic"><svg aria-hidden="true">
                  <use href="#i-ig" />
                </svg></span><span><b>Instagram</b><a href={site.instagram} target="_blank"
                  rel="noopener" data-ig="contato">{site.instagramUsuario}</a></span></div>
          </div>
        </div>
        <form id="form" className="rv d1" noValidate>
          <h3>Envie uma mensagem</h3>
          <p>Preencha os campos e a mensagem abre pronta no WhatsApp da clínica.</p>
          <div className="duas">
            <div className="campo"><label htmlFor="fNome">Seu nome</label><input id="fNome" autoComplete="name" required
              aria-describedby="fErro" /></div>
            <div className="campo"><label htmlFor="fPet">Nome do pet</label><input id="fPet" required
              aria-describedby="fErro" /></div>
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
          <button className="btn btn-primario" type="submit"><svg aria-hidden="true">
              <use href="#i-wa" />
            </svg>Enviar pelo WhatsApp</button>
        </form>
      </div>
      <div className="wrap mapa-wrap">
        <div className="mapa rv-img"><iframe title="Mapa com a localização da Dermabichos" loading="lazy"
            referrerPolicy="no-referrer-when-downgrade" src={site.mapaEmbed}></iframe>
        </div>
        <a className="link-ig" style={{ marginTop: '16px' }} href={site.comoChegar}
          target="_blank" rel="noopener"><svg aria-hidden="true">
            <use href="#i-pin" />
          </svg>Como chegar</a>
      </div>
    </section>
  );
}
