import { entityGraph } from "../data/entity";
import SEO from "../components/SEO";
import BrunoSection from "../components/BrunoSection";

export default function Sobre() {
  return (
    <div className="pt-32 pb-20 bg-brand-warm min-h-screen">
      <SEO title="Sobre Nós | Orvalia Studio" description="Conheça Bruno Correa Gomes, fundador da Orvalia Studio: consultoria comercial, gestão empresarial, marketing e automação em Indaiatuba." canonical="https://orvalia.com.br/sobre/" schema={entityGraph} />
      
      <div className="container mx-auto px-6 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-8 h-[2px] bg-brand-cyan-dark" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-brand-cyan-dark">
            O Estúdio
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-sans font-medium text-brand-ink tracking-tight mb-6 leading-[1.05]">
          Sobre <span className="italic font-serif font-light text-[#55605D]">Nós.</span>
        </h1>
      </div>

      <BrunoSection />
      <section className="container mx-auto px-6 mt-8"><h2 className="text-3xl font-medium mb-4">Experiência aplicada aos negócios</h2><p className="text-brand-muted leading-relaxed max-w-3xl">Bruno Correa Gomes reúne 18 anos de experiência no setor financeiro, com atuação em gestão comercial e liderança regional. Na Orvalia, essa experiência orienta o diagnóstico, a definição de prioridades e o acompanhamento de soluções empresariais.</p></section>
    </div>
  );
}
