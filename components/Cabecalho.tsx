export default function Cabecalho() {
  return (
    <header id="header">
      <div className="nav">
        <a className="logo" href="#topo" aria-label="Dermabichos, início"><img
            src="https://dermabichos.com.br/wp-content/uploads/2018/10/dermabichos-logo.svg" alt="Dermabichos" /></a>
        <ul id="menuLinks">
          <li><a href="#sobre">Sobre a clínica</a></li>
          <li><a href="#dra">Dra. Tamires</a></li>
          <li><a href="#servicos">Serviços</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
        <div className="nav-acoes">
          <a className="btn btn-ig" href="https://www.instagram.com/dermabichos" target="_blank" rel="noopener"
            data-ig="header"><svg>
              <use href="#i-ig" />
            </svg><span>Siga no Instagram</span></a>
          <button type="button" className="menu-btn" id="menuBtn" aria-label="Abrir menu" aria-expanded="false"
            aria-controls="menuLinks"><span></span><span></span><span></span></button>
        </div>
      </div>
    </header>
  );
}
