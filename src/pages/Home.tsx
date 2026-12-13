import { Link } from "react-router-dom";
import { homeFaqs, studioProfile } from "../data/studio";
import SEO from "../components/SEO";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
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
      <section id="areas" className="scroll-mt-28 py-12 md:py-20 bg-brand-warm border-t border-brand-line">
        <div className="container mx-auto px-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-brand-cyan-dark mb-5">01 / O que resolvemos</p>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight max-w-4xl">Qual é o problema da sua empresa hoje?</h2>
          <p className="mt-4 mb-7 max-w-3xl text-lg text-brand-muted leading-relaxed">Escolha o que precisa melhorar. Não é necessário contratar um pacote completo.</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 border border-brand-line divide-y lg:divide-y-0 lg:divide-x divide-brand-line">
            <article id="strategy" className="scroll-mt-28 p-6 md:p-9 flex flex-col gap-5">
              <span className="font-mono text-xs font-bold text-brand-cyan-dark tracking-widest">01 / ORVALIA STRATEGY</span>
              <h3 className="text-3xl font-medium tracking-tight">Minha empresa depende de mim para tudo.</h3>
              <p className="text-brand-muted leading-relaxed">Organizamos a operação para você saber o que precisa ser feito, quem faz e quando.</p>
              <ul className="space-y-3 text-sm leading-relaxed list-disc pl-5">
                <li>Planejamento e organização da empresa</li>
                <li>Pedidos, prazos e responsabilidades definidos</li>
                <li>Controle de custos, vendas e resultados</li>
                <li>Organização de acordos comerciais, com validação jurídica por advogado</li>
              </ul>
              <Link to="/contato/" className="project-detail-link mt-auto self-start">Quero organizar minha empresa ↗</Link>
            </article>
            <article id="studio" className="scroll-mt-28 p-6 md:p-9 flex flex-col gap-5">
              <span className="font-mono text-xs font-bold text-brand-cyan-dark tracking-widest">02 / ORVALIA STUDIO</span>
              <span id="gap-percepcao" className="scroll-mt-28" /><h3 className="text-3xl font-medium tracking-tight">Preciso atrair mais clientes.</h3>
              <p className="text-brand-muted leading-relaxed">Identidade visual e criação de sites em Indaiatuba e Campinas para apresentar melhor seu trabalho e facilitar novos contatos.</p>
              <ul className="space-y-3 text-sm leading-relaxed">
                <li><Link className="project-detail-link" to="/branding/">Marca e identidade ↗</Link></li>
                <li><Link className="project-detail-link" to="/sites/">Sites estratégicos ↗</Link></li>
                <li><Link className="project-detail-link" to="/seo-geo/">Ser encontrado no Google e nas buscas com IA ↗</Link></li>
                <li><Link className="project-detail-link" to="/redes-sociais/">Redes sociais e conteúdo ↗</Link></li>
              </ul>
              <Link to="/portfolio/" className="project-detail-link mt-auto self-start">Conhecer nossos trabalhos ↗</Link>
            </article>
            <article className="p-6 md:p-9 flex flex-col gap-5 bg-brand-ink text-brand-warm">
              <span className="font-mono text-xs font-bold text-brand-cyan tracking-widest">03 / ORVALIA INTELLIGENCE</span>
              <h3 className="text-3xl font-medium tracking-tight">Perco tempo com tarefas repetitivas.</h3>
              <p className="text-[#b1bdb8] leading-relaxed">Criamos assistentes de IA personalizados para ajudar sua equipe a atender, organizar informações e executar rotinas.</p>
              <ul className="space-y-3 text-sm leading-relaxed list-disc pl-5">
                <li>Responder dúvidas e organizar pedidos de orçamento</li>
                <li>Encontrar informações sem depender de alguém</li>
                <li>Preparar propostas e acompanhar tarefas</li>
                <li>Acompanhar indicadores e identificar pendências</li>
              </ul>
              <a href="/intelligence/" className="mt-auto self-start text-brand-cyan font-semibold underline underline-offset-4">Ver exemplos de automação ↗</a>
            </article>
          </div>
        </div>
      </section>
      <FormasTrabalhar />
      <nav className="container mx-auto px-6 py-7 flex flex-wrap gap-x-10 gap-y-3" aria-label="Planeje seu investimento">
        <Link className="project-detail-link" to="/blog/identidade-visual-precos/">O que define o custo de uma identidade visual ↗</Link>
        <Link className="project-detail-link" to="/blog/quanto-custa-site-indaiatuba/">Como comparar propostas de sites ↗</Link>
      </nav>

      {/* Projetos */}
      <Projects />

      {/* 4. MÉTODO */}
      <section id="metodo" className="scroll-mt-28 py-12 md:py-20 bg-brand-warm border-t border-brand-line">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-8">Como funciona na prática</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              ["01", "Você conta o problema", "Conversamos sobre sua empresa, suas prioridades e o que está tomando seu tempo."],
              ["02", "Definimos a solução", "Você recebe uma proposta com entregas, valores e prazos antes de contratar."],
              ["03", "Colocamos em prática", "Implementamos o que foi combinado e acompanhamos os resultados definidos no projeto."]
            ].map(([number,title,description]) => <li key={number} className="border-t border-brand-line pt-5"><span className="font-mono text-xs text-brand-cyan-dark">{number}</span><h3 className="text-xl font-semibold mt-2 mb-2">{title}</h3><p className="text-brand-muted leading-relaxed">{description}</p></li>)}
          </ol>
          <Link to="/contato/" className="project-detail-link inline-block mt-8">Conversar sobre meu negócio ↗</Link>
        </div>
      </section>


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
