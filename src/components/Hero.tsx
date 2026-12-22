import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Hero({ priorityNavigation }: { priorityNavigation?: ReactNode } = {}) {
  return <section data-contact-hero className="orv-opening bg-brand-mineral text-brand-ink">
    <div className="container mx-auto px-6 orv-opening-grid">
      <div className="orv-opening-copy">
        <p className="orv-opening-label">Consultoria comercial e de gestão em Indaiatuba</p>
        <h1 className="orv-display">Organize a operação.<br /> <em>Venda melhor.</em></h1>
        <p className="orv-intro">Ajudamos sua empresa a acompanhar orçamentos em aberto, organizar processos e reduzir tarefas repetitivas.</p>
        {priorityNavigation}
        <div className="orv-actions">
          <a className="orv-primary" href="https://wa.me/5519992364061?text=Ol%C3%A1%2C%20Bruno!%20Quero%20melhorar%20minha%20empresa." target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_floating_click" data-analytics-location="hero">Falar com Bruno no WhatsApp <ArrowUpRight size={19}/></a>
          <a className="orv-text-link" href="#formas-trabalhar">Conhecer os serviços</a>
        </div>
        <p className="orv-note"><Link to="/contato/">Enviar pelo formulário</Link></p>
      </div>
      <Link className="orv-hero-project" to="/portfolio/quinta-de-caraiva/">
        <figure>
          <img src="/cases/quinta-de-caraiva-mobile.jpg" width={899} height={1536} fetchPriority="high" decoding="async"
            alt="Captura da página de hospedagem com o botão Reservar sua estadia" />
          <figcaption>
            <strong>Quinta de Caraíva <ArrowUpRight size={16} aria-hidden="true" /></strong>
            <span>Site da hospedagem com contato direto para reservas.</span>
          </figcaption>
        </figure>
      </Link>
    </div>
    <div className="container mx-auto px-6"><div className="orv-opening-foot">Indaiatuba e região <span>Atendimento em todo o Brasil</span></div></div>
  </section>;
}
