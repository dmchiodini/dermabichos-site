import Icones from '@/components/Icones';
import Cabecalho from '@/components/Cabecalho';
import Hero from '@/components/Hero';
import Sobre from '@/components/Sobre';
import DraTamires from '@/components/DraTamires';
import Servicos from '@/components/Servicos';
import Contato from '@/components/Contato';
import Rodape from '@/components/Rodape';
import WhatsAppFlutuante from '@/components/WhatsAppFlutuante';
import Interacoes from '@/components/Interacoes';

export default function Home() {
  return (
    <>
      <a className="pular" href="#topo">Pular para o conteúdo</a>
      <Icones />
      <Cabecalho />
      <main id="topo" tabIndex={-1}>
        <Hero />
        <Sobre />
        <DraTamires />
        <Servicos />
        <Contato />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
      <Interacoes />
    </>
  );
}
