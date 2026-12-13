import { Link } from "react-router-dom";
import DewPointScene from "./DewPointScene";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section data-contact-hero className="hero-opening relative bg-brand-mineral text-brand-ink isolate overflow-hidden">
      <div className="relative lg:min-h-[78svh] flex items-center px-6 md:px-10 lg:px-16 pt-28 pb-10 lg:pb-12">
        
        <div className="w-full max-w-[1550px] mx-auto">
          
          {/* Coluna Esquerda: Narrativa Editorial */}
          <div className="hero-copy relative z-10">
            <div className="flex items-center gap-3 text-xs tracking-[0.19em] font-bold text-brand-muted mb-4 md:mb-8">
              <span className="block w-2.5 h-2.5 rounded-full bg-[#008a86] border-2 border-[#4fcfc9]"></span>
              CONSULTORIA · MARKETING · TECNOLOGIA
            </div>
            
            <h1 className="text-sm md:text-base font-semibold leading-relaxed tracking-tight max-w-[720px] text-brand-muted mb-5">
              Consultoria empresarial, marketing e inteligência artificial
            </h1>
            <h2 className="text-[clamp(2.25rem,9vw,3.75rem)] lg:text-[4.6vw] font-medium leading-[0.96] tracking-tight max-w-[880px] text-brand-ink m-0">
              Venda mais. Organize sua empresa. <br className="hidden md:block"/>
              <span className="text-[#55605d]">Ganhe tempo.</span>
            </h2>
            
            <p className="text-brand-muted text-lg md:text-xl leading-relaxed max-w-[610px] mt-5">
              Organizamos processos, melhoramos sua presença digital e automatizamos tarefas repetitivas. Você ganha mais controle sobre o negócio e pode dedicar mais tempo aos clientes.
            </p>
            
            <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 mt-6">
              <a
                href="https://wa.me/5519992364061?text=Ol%C3%A1%2C%20Bruno!%20Quero%20melhorar%20minha%20empresa."
                target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_floating_click" data-analytics-page="/"
                className="inline-flex items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-brand-ink text-brand-warm border border-brand-ink text-sm font-semibold w-full sm:w-auto min-w-0 hover:bg-[#2c4141] hover:-translate-y-0.5 transition-all"
              >
                Falar com Bruno pelo WhatsApp <ArrowUpRight size={16} className="text-brand-cyan" />
              </a>
              <a 
                href="#areas" 
                className="inline-flex items-center gap-3 text-brand-ink text-sm font-semibold border-b border-[#7d8683] pb-1 hover:border-brand-ink transition-all"
              >
                Ver o que resolvemos ↘
              </a>
            </div>

            <p className="hero-contact-note">Conversa inicial sem compromisso. Prefere e-mail? <Link to="/contato/" className="underline underline-offset-2">Você preenche um formulário curto. Bruno analisa e responde pelo e-mail informado.</Link></p>

            <div className="flex flex-wrap justify-between items-center gap-4 max-w-[640px] border-t border-[#bec4bf] pt-4 mt-6 md:mt-10 text-xs text-brand-muted tracking-widest uppercase">
              <span>Indaiatuba · Campinas · Brasil</span>
              <span>Estratégia que vira execução.</span>
            </div>
          </div>


        </div>
      </div>
      <div className="hidden lg:block"><DewPointScene /></div>
    </section>
  );
}
