import Audience from "../components/Audience";
import { Link } from "react-router-dom";
import { homeFaqs, studioProfile } from "../data/studio";
import SEO from "../components/SEO";
import Hero from "../components/Hero";
import GapPercepcao from "../components/GapPercepcao";
import Projects from "../components/Projects";
import Metodo from "../components/Metodo";
import FormasTrabalhar from "../components/FormasTrabalhar";
import BrunoSection from "../components/BrunoSection";
import PosicionamentoLocal from "../components/PosicionamentoLocal";
import CTA from "../components/CTA";

const orgSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'ProfessionalService', '@id': 'https://orvalia.com.br/#organization', name: studioProfile.name, url: 'https://orvalia.com.br/', logo: 'https://orvalia.com.br/brand/v12e/orvalia-wordmark-light.svg', description: 'Consultoria empresarial, estruturação de processos, estratégia comercial, branding, sites e assistentes de inteligência artificial personalizados. Base em Indaiatuba, São Paulo; atendimento a Campinas e região e projetos a distância.', email: studioProfile.email, telephone: studioProfile.telephone, address: { '@type': 'PostalAddress', addressLocality: 'Indaiatuba', addressRegion: 'SP', addressCountry: 'BR' }, areaServed: studioProfile.areas, founder: { '@id': 'https://orvalia.com.br/#founder' } },
    { '@type': 'Person', '@id': 'https://orvalia.com.br/#founder', name: studioProfile.founder, jobTitle: 'Fundador e responsável pelos projetos da Orvalia', sameAs: [studioProfile.linkedin], worksFor: { '@id': 'https://orvalia.com.br/#organization' } },
    { '@type': 'WebSite', '@id': 'https://orvalia.com.br/#website', name: studioProfile.name, url: 'https://orvalia.com.br/', inLanguage: 'pt-BR', publisher: { '@id': 'https://orvalia.com.br/#organization' } },
    { '@type': 'FAQPage', '@id': 'https://orvalia.com.br/#faq', mainEntity: homeFaqs.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) },
  ],
};

export default function Home() {
  return (
    <>
      <SEO
        title="Consultoria empresarial, marketing e inteligência artificial | Orvalia"
        description="Consultoria empresarial, processos, branding, sites e assistentes de IA personalizados em Indaiatuba, Campinas e em todo o Brasil."
        socialTitle="Orvalia | Estratégia para crescer. Inteligência para evoluir."
        socialDescription="Três frentes integradas: consultoria empresarial, marca e presença digital, inteligência artificial aplicada aos negócios."
        canonical="https://orvalia.com.br/"
        schema={orgSchema}
      />
      {/* Abertura e identificação do público */}
      <Hero />
      <section id="areas" className="scroll-mt-28 py-20 md:py-28 bg-brand-warm border-t border-brand-line">
        <div className="container mx-auto px-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-brand-cyan-dark mb-5">01 / Uma visão integrada</p>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight max-w-4xl">Três frentes. Um negócio mais preparado para crescer.</h2>
          <p className="mt-5 mb-12 max-w-3xl text-lg text-brand-muted leading-relaxed">Você pode contratar uma frente específica ou combinar as três a partir de um diagnóstico. Não é necessário contratar um pacote completo.</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 border border-brand-line divide-y lg:divide-y-0 lg:divide-x divide-brand-line">
            <article id="strategy" className="scroll-mt-28 p-6 md:p-9 flex flex-col gap-5">
              <span className="font-mono text-xs font-bold text-brand-cyan-dark tracking-widest">01 / ORVALIA STRATEGY</span>
              <h3 className="text-3xl font-medium tracking-tight">Gestão e estratégia empresarial</h3>
              <p className="text-brand-muted leading-relaxed">Para quem está iniciando, assumindo ou reorganizando uma empresa e precisa estruturar a operação com clareza.</p>
              <ul className="space-y-3 text-sm leading-relaxed list-disc pl-5">
                <li>Diagnóstico, modelo de negócio e planejamento</li>
                <li>Fluxos, procedimentos e responsabilidades</li>
                <li>Estratégia comercial, custos e indicadores</li>
                <li>Apoio à organização de acordos comerciais e requisitos contratuais, com validação jurídica por advogado</li>
              </ul>
              <Link to="/contato/" className="project-detail-link mt-auto self-start">Conversar sobre meu negócio ↗</Link>
            </article>
            <article id="studio" className="scroll-mt-28 p-6 md:p-9 flex flex-col gap-5">
              <span className="font-mono text-xs font-bold text-brand-cyan-dark tracking-widest">02 / ORVALIA STUDIO</span>
              <h3 className="text-3xl font-medium tracking-tight">Marca e presença digital</h3>
              <p className="text-brand-muted leading-relaxed">Identidade visual e criação de sites em Indaiatuba e Campinas, com posicionamento e comunicação voltados ao negócio.</p>
              <ul className="space-y-3 text-sm leading-relaxed">
                <li><Link className="project-detail-link" to="/branding/">Marca e identidade ↗</Link></li>
                <li><Link className="project-detail-link" to="/sites/">Sites estratégicos ↗</Link></li>
                <li><Link className="project-detail-link" to="/seo-geo/">SEO, GEO e presença nas buscas ↗</Link></li>
                <li><Link className="project-detail-link" to="/redes-sociais/">Redes sociais e conteúdo ↗</Link></li>
              </ul>
              <Link to="/portfolio/" className="project-detail-link mt-auto self-start">Conhecer nossos trabalhos ↗</Link>
            </article>
            <article className="p-6 md:p-9 flex flex-col gap-5 bg-brand-ink text-brand-warm">
              <span className="font-mono text-xs font-bold text-brand-cyan tracking-widest">03 / ORVALIA INTELLIGENCE</span>
              <h3 className="text-3xl font-medium tracking-tight">IA que facilita a operação</h3>
              <p className="text-[#b1bdb8] leading-relaxed">Assistentes personalizados com informações e processos da empresa, desenhados para apoiar pessoas e reduzir tarefas repetitivas.</p>
              <ul className="space-y-3 text-sm leading-relaxed list-disc pl-5">
                <li>Atendimento e qualificação comercial</li>
                <li>Consulta a documentos e conhecimento interno</li>
                <li>Automação de rotinas administrativas</li>
                <li>Indicadores e apoio à decisão</li>
              </ul>
              <a href="/intelligence/" className="mt-auto self-start text-brand-cyan font-semibold underline underline-offset-4">Conhecer soluções e demonstração ↗</a>
            </article>
          </div>
        </div>
      </section>
      <Audience />

      {/* 2. O GAP DE PERCEPÇÃO */}
      <GapPercepcao />

      <FormasTrabalhar />
      <nav className="container mx-auto px-6 py-7 flex flex-wrap gap-x-10 gap-y-3" aria-label="Planeje seu investimento">
        <Link className="project-detail-link" to="/blog/identidade-visual-precos/">O que define o custo de uma identidade visual ↗</Link>
        <Link className="project-detail-link" to="/blog/quanto-custa-site-indaiatuba/">Como comparar propostas de sites ↗</Link>
      </nav>

      {/* Projetos */}
      <Projects />

      {/* 4. MÉTODO */}
      <Metodo />


      {/* 6. BRUNO / VISÃO ESTRATÉGICA E COMERCIAL */}
      <BrunoSection />

      {/* 7. PRESENÇA REGIONAL / INDAIATUBA */}
      <PosicionamentoLocal />

      {/* FAQ visível e alinhado ao schema da página */}
      <section className="py-20 md:py-28 bg-brand-mineral text-brand-ink border-t border-brand-line">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-brand-cyan-dark mb-5">07 / Perguntas frequentes</p>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">Antes de dar o próximo passo.</h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-brand-line">
            {homeFaqs.map(item => <details key={item.question} className="py-6 group">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-6 text-lg font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-cyan-dark">{item.question}<span aria-hidden="true" className="text-brand-cyan-dark text-2xl">+</span></summary>
              <p className="pt-4 text-brand-muted leading-relaxed max-w-3xl">{item.answer}</p>
            </details>)}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <CTA />
    </>
  );
}
