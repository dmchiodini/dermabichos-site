export default function Servicos() {
  // SERVIÇOS
  return (
    <section className="servicos" id="servicos">
      <div className="wrap">
        <div className="serv-topo">
          <div>
            <span className="secao-nome rv">Serviços</span>
            <h2 className="rv d1">Cuidado completo, da pele ao bem-estar</h2>
          </div>
        </div>

        <div className="abas-linha">
          <div className="abas-nav rv d2">
          <button type="button" className="abas-seta ant" id="abasAnt" aria-label="Ver serviços anteriores"
            tabIndex={-1}><svg style={{ transform: 'scaleX(-1)' }}>
              <use href="#i-seta" />
            </svg></button>
          <div className="abas" role="tablist" aria-label="Serviços" id="abas">
            <span className="ind" aria-hidden="true"></span>
            <button role="tab" id="t-derma" aria-controls="p-derma" aria-selected="true">Dermatologia</button>
            <button role="tab" id="t-banho" aria-controls="p-banho" aria-selected="false" tabIndex={-1}>Banho e
              tosa</button>
            <button role="tab" id="t-clinica" aria-controls="p-clinica" aria-selected="false" tabIndex={-1}>Clínica
              geral</button>
            <button role="tab" id="t-petshop" aria-controls="p-petshop" aria-selected="false" tabIndex={-1}>Pet shop e
              farmácia</button>
            <button role="tab" id="t-daycare" aria-controls="p-daycare" aria-selected="false" tabIndex={-1}>Day
              care</button>
          </div>
          <button type="button" className="abas-seta prox" id="abasProx" aria-label="Ver mais serviços"
            tabIndex={-1}><svg>
              <use href="#i-seta" />
            </svg></button>
          </div>
          <div className="serv-contato rv d3">
            <a className="btn btn-primario"
              href="https://api.whatsapp.com/send?phone=5511951284166&text=Ol%C3%A1%2C%20Dermabichos!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20os%20servi%C3%A7os."
              target="_blank" rel="noopener"><svg>
                <use href="#i-wa" />
              </svg>Entrar em contato</a>
          </div>
        </div>

        <div className="rv d3">
          <div className="painel ativo" role="tabpanel" id="p-derma" aria-labelledby="t-derma">
            <div className="foto"><img
                src="https://dermabichos.com.br/wp-content/uploads/2022/05/imagem-dermatologia-06-1024x807.jpg"
                alt="Exame de videotoscopia em um spitz, com a imagem ampliada no notebook" /></div>
            <div className="corpo">
              <h3>Dermatologia veterinária</h3>
              <p className="muted">Uma consulta especializada que investiga o histórico do seu pet e usa os exames certos
                para chegar a um diagnóstico preciso.</p>
              <ul className="exames">
                <li><b>Videotoscópio</b>Câmera com 400x para lesões na pele e nos ouvidos</li>
                <li><b>Luz de Wood</b>Triagem que revela fungos e descamação</li>
                <li><b>Citologia de pele</b>Identifica bactérias e fungos</li>
                <li><b>Citologia de cerúmen</b>Análise da secreção dos ouvidos</li>
                <li><b>Parasitológico cutâneo</b>Identifica sarnas</li>
                <li><b>Tricografia</b>Avalia alterações na pelagem</li>
                <li><b>Teste alérgico</b>Alergias ambientais ou alimentares</li>
                <li><b>Laboratórios parceiros</b>Para exames mais específicos</li>
              </ul>
            </div>
          </div>

          <div className="painel" role="tabpanel" id="p-banho" aria-labelledby="t-banho" hidden>
            <div className="foto"><img
                src="https://dermabichos.com.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-10.35.28-768x1024.jpeg"
                alt="Spitz com gravatinha depois do banho" /></div>
            <div className="corpo">
              <h3>Banho e tosa</h3>
              <p className="muted">Atendimento diferenciado com uso de checklist, respeitando o cuidado especial com o seu
                pet. Caso alguma irregularidade seja encontrada durante o banho, o tutor é avisado pela nossa equipe.
              </p>
              <ul className="lista-simples duas-col">
                <li>Produtos com extratos naturais amazônicos</li>
                <li>Xampu de face que não agride os olhos</li>
                <li>Toalhas esterilizadas por lavanderia especializada em pets</li>
                <li>Algodão hidrofóbico nos ouvidos</li>
                <li>Banho terapêutico com pausas, respeitando o protocolo veterinário</li>
                <li>Tosa na máquina ou na tesoura, de acordo com o gosto do cliente</li>
                <li>Escovação dentária e antisséptico bucal</li>
                <li>Equipe qualificada que ama o que faz</li>
              </ul>
              <div className="painel-acoes">
                <a className="link-ig" href="https://www.instagram.com/dermabichos" target="_blank" rel="noopener"
                  data-ig="banho"><svg>
                    <use href="#i-ig" />
                  </svg>Ver resultados no Instagram</a>
              </div>
            </div>
          </div>

          <div className="painel" role="tabpanel" id="p-clinica" aria-labelledby="t-clinica" hidden>
            <div className="foto"><img
                src="https://dermabichos.com.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-10.38.43-1024x1024.jpeg"
                alt="Carteira de vacinação sendo preenchida ao lado de um cão" /></div>
            <div className="corpo">
              <h3>Clínica geral</h3>
              <p className="muted">Além do atendimento especializado em dermatologia, a Dermabichos também realiza
                atendimento clínico geral. Caso seja necessário, o animal é encaminhado para um dos parceiros para
                atendimento específico.</p>
              <ul className="lista-simples">
                <li>Vacinação importada</li>
                <li>Microchip BackHome Bioglass</li>
                <li>Atestado de viagem</li>
              </ul>
            </div>
          </div>

          <div className="painel" role="tabpanel" id="p-petshop" aria-labelledby="t-petshop" hidden>
            <div className="foto"><img
                src="https://dermabichos.com.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-10.33.14-768x1024.jpeg"
                alt="Shih tzu ao lado de produtos de banho" /></div>
            <div className="corpo">
              <h3>Pet shop e farmácia</h3>
              <p className="muted">Com diferencial no atendimento, o pet shop e a farmácia têm ambiente aconchegante e
                climatizado, atendimento afetuoso e os melhores produtos do mercado veterinário.</p>
              <ul className="lista-simples">
                <li>Auxílio na compra da melhor ração</li>
                <li>Antipulgas</li>
                <li>Brinquedos</li>
              </ul>
            </div>
          </div>

          <div className="painel" role="tabpanel" id="p-daycare" aria-labelledby="t-daycare" hidden>
            <div className="foto"><img
                src="https://dermabichos.com.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-10.27.47-scaled.jpeg"
                alt="Espaço da Creche dos Baixinhos com grama sintética e brinquedos" /></div>
            <div className="corpo">
              <h3>Creche dos Baixinhos</h3>
              <p className="muted">A Creche dos Baixinhos foi projetada para atender até 15 cachorros de pequeno porte, com
                atividades e brincadeiras que permitem conforto, descontração e interação com novos amigos enquanto você
                realiza suas atividades.</p>
              <ul className="lista-simples">
                <li>Cães de pequeno porte, até 10 kg (sob avaliação)</li>
                <li>Consulte a clínica para mais informações</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="serv-contato-final">
          <a className="btn btn-primario"
            href="https://api.whatsapp.com/send?phone=5511951284166&text=Ol%C3%A1%2C%20Dermabichos!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20os%20servi%C3%A7os."
            target="_blank" rel="noopener"><svg>
              <use href="#i-wa" />
            </svg>Entrar em contato</a>
        </div>
      </div>
    </section>
  );
}
