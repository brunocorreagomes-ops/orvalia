import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="gap-diagnostico" className="py-12 md:py-20 bg-brand-ink text-brand-warm">
      <div className="container mx-auto px-6">
        
        <div className="flex items-center gap-4 mb-8">
          <div className="w-8 h-[2px] bg-brand-cyan" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-[#b0d1cb]">
            08 / Vamos conversar
          </span>
        </div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[clamp(2.25rem,10vw,3.75rem)] md:text-[8vw] font-sans font-medium tracking-tight leading-[0.94] my-10 md:my-16"
        >
          Vamos conversar <br />
          <span className="italic font-serif font-light text-brand-cyan">sobre sua empresa.</span>
        </motion.h2>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#56615d] pb-8">
          <p className="max-w-[520px] text-[#b1bdb8] text-lg md:text-xl leading-relaxed">
            Conte o que está dificultando seu dia a dia ou impedindo seu negócio de crescer. Vamos entender sua necessidade e definir o melhor caminho, sem compromisso.
          </p>
          
          <a
            href="https://wa.me/5519992364061?text=Ol%C3%A1%2C%20Bruno!%20Quero%20conversar%20sobre%20minha%20empresa." target="_blank" rel="noopener noreferrer"
            data-analytics-event="whatsapp_floating_click"
            data-analytics-location="cta_final"
            className="inline-flex items-center justify-between gap-6 px-8 py-5 bg-brand-cyan text-brand-ink font-bold text-xs uppercase tracking-widest hover:bg-[#80e6e2] transition-colors shrink-0"
          >
            Falar pelo WhatsApp <ArrowUpRight size={18} />
          </a>
          <Link to="/contato/" className="underline underline-offset-4 text-sm">Prefiro enviar pelo formulário</Link>
        </div>



      </div>
    </section>
  );
}
