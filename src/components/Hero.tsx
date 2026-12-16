import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  const [active, setActive] = useState(false);
  return <section data-contact-hero className="orv-opening bg-brand-mineral text-brand-ink">
    <div className="container mx-auto px-6 orv-opening-grid">
      <div className="orv-opening-copy">
        <p className="orv-opening-label">Consultoria estratégica e comercial para empresas</p>
        <h1 className="orv-display">Seu negócio pode ir <em>mais longe.</em></h1>
        <p className="orv-intro">Ajudamos você a vender melhor, organizar sua empresa e ganhar tempo. Entendemos sua realidade e construímos a solução com você, do planejamento à prática.</p>
        <div className="orv-actions">
          <a className="orv-primary" href="https://wa.me/5519992364061?text=Ol%C3%A1%2C%20Bruno!%20Quero%20melhorar%20minha%20empresa." target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_floating_click" data-analytics-location="hero">Conversar sem compromisso <ArrowUpRight size={19}/></a>
          <a className="orv-text-link" href="#areas">Veja como podemos ajudar ↓</a>
        </div>
        <p className="orv-note">Atendimento direto com Bruno. <Link to="/contato/">Prefere escrever? Você preenche um formulário curto. Bruno analisa e responde pelo e-mail informado.</Link></p>
      </div>
      <div className="orv-art" data-active={active}>
        <button type="button" className="orv-art-button" aria-pressed={active} aria-label="Alternar composição visual da Orvalia" onClick={()=>setActive(v=>!v)}>
          <svg viewBox="0 0 360 320" aria-hidden="true" className="orv-art-svg">
            <path d="M24 268 L24 48 L136 48 L136 178 L244 178 L244 48 L336 48" fill="none" stroke="currentColor" strokeWidth="1"/>
            <path className="orv-art-path" d="M24 268 L136 156 L244 156 L336 48" fill="none" stroke="#006a67" strokeWidth="3"/>
            <circle className="orv-art-point" cx="244" cy="156" r="8" fill="#006a67"/>
            <path d="M24 284 H336 M24 278 V290 M336 278 V290" stroke="currentColor" opacity=".4"/>
          </svg>
          <span className="orv-art-caption">Um caminho próprio para cada negócio.</span>
        </button>
      </div>
    </div>
    <div className="container mx-auto px-6"><div className="orv-opening-foot">Indaiatuba e região <span>Atendimento em todo o Brasil</span></div></div>
  </section>;
}
