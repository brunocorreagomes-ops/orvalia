import { Link } from "react-router-dom";
import { homeFaqs, studioProfile } from "../data/studio";
import SEO from "../components/SEO";
import Hero from "../components/Hero";
import { projects } from "../data/projects";
import BrunoSection from "../components/BrunoSection";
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
        title="Consultoria empresarial e comercial sob medida | Orvalia"
        description="Consultoria estratégica e comercial sob medida para melhorar vendas, organizar processos e automatizar rotinas. Indaiatuba, Campinas e todo o Brasil."
        socialTitle="Orvalia | Consultoria empresarial sob medida"
        socialDescription="Entendemos o que trava sua empresa e desenhamos soluções sob medida para melhorar vendas, processos e produtividade."
        canonical="https://orvalia.com.br/"
        schema={orgSchema}
      />
      {/* Abertura e identificação do público */}
      <Hero />
      <section id="areas" className="scroll-mt-28 py-12 md:py-20 bg-brand-warm border-t border-brand-line">
        <div className="container mx-auto px-6">
          <p className="font-mono text-xs uppercase tracking-widest font-bold text-brand-cyan-dark mb-4">O que ajudamos a resolver</p>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight max-w-4xl">Sua empresa enfrenta algum desses problemas?</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mt-7">
            <article id="strategy" className="scroll-mt-28 p-5 md:p-7 border border-brand-line">
              <h3 className="text-2xl font-medium tracking-tight mb-3">Tudo depende de mim.</h3>
              <p className="text-brand-muted leading-relaxed">Pedidos atrasados, falta de controle, responsabilidades indefinidas e decisões sem informação.</p>
              <p className="font-semibold mt-4 text-brand-ink">O que buscamos melhorar:</p><p className="mt-1 text-brand-muted">Processos claros, prazos, responsabilidades e controle de custos e resultados.</p>
            </article>
            <article className="p-5 md:p-7 border border-brand-line">
              <h3 className="text-2xl font-medium tracking-tight mb-3">Vendo menos do que poderia.</h3>
              <p className="text-brand-muted leading-relaxed">Orçamentos sem retorno, clientes que não chegam e uma oferta que não comunica seu valor.</p>
              <p className="font-semibold mt-4 text-brand-ink">O que buscamos melhorar:</p><p className="mt-1 text-brand-muted">Captação, acompanhamento comercial, posicionamento e conversão de oportunidades.</p>
            </article>
            <article className="p-5 md:p-7 border border-brand-line">
              <h3 className="text-2xl font-medium tracking-tight mb-3">Minha equipe perde tempo.</h3>
              <p className="text-brand-muted leading-relaxed">Perguntas repetidas, cadastros manuais e informações espalhadas em mensagens e planilhas.</p>
              <p className="font-semibold mt-4 text-brand-ink">O que buscamos melhorar:</p><p className="mt-1 text-brand-muted">Rotinas mais simples, informações acessíveis e automação com supervisão humana.</p>
            </article>
          </div>
          <Link to="/contato/" className="project-detail-link inline-block mt-6">Quero entender o que posso melhorar ↗</Link>
          <div className="mt-9 pt-6 border-t border-brand-line">
            <h3 className="text-xl font-semibold mb-4">Cada negócio tem uma realidade diferente.</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm text-brand-muted leading-relaxed">
              <p><strong className="text-brand-ink block mb-1">Marcenaria</strong>Organizar pedidos, prazos, custos e responsabilidades para reduzir atrasos e acompanhar a produção.</p>
              <p><strong className="text-brand-ink block mb-1">Empresa de serviços</strong>Estruturar orçamentos e retornos comerciais para não perder oportunidades por falta de acompanhamento.</p>
              <p><strong className="text-brand-ink block mb-1">Pousada</strong>Facilitar a descoberta do negócio, o atendimento e as solicitações de reserva.</p>
            </div>
            <p className="text-xs text-brand-muted mt-4">Exemplos de necessidades e soluções possíveis, não resultados comprovados de projetos anteriores.</p>
          </div>
        </div>
      </section>
      {/* 4. MÉTODO */}
      <section id="metodo" className="scroll-mt-28 py-12 md:py-20 bg-brand-warm border-t border-brand-line">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-8">Como funciona na prática</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              ["01", "Você conta o problema", "Entendemos seu segmento, equipe, clientes, números e prioridades. Não existe uma solução igual para todos."],
              ["02", "Definimos a solução", "Identificamos causas, priorizamos ações e definimos entregas, indicadores, valores e prazos com você."],
              ["03", "Colocamos em prática", "Executamos o plano com sua equipe e acompanhamos os indicadores acordados, ajustando quando necessário."]
            ].map(([number,title,description]) => <li key={number} className="border-t border-brand-line pt-5"><span className="font-mono text-xs text-brand-cyan-dark">{number}</span><h3 className="text-xl font-semibold mt-2 mb-2">{title}</h3><p className="text-brand-muted leading-relaxed">{description}</p></li>)}
          </ol>
          <Link to="/contato/" className="project-detail-link inline-block mt-8">Conversar sobre meu negócio ↗</Link>
        </div>
      </section>


      <section id="formas-trabalhar" className="scroll-mt-28 py-12 md:py-20 bg-brand-ink text-brand-warm">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight">Uma consultoria. As soluções que seu negócio precisa.</h2>
          <p className="text-[#b1bdb8] max-w-3xl mt-4 leading-relaxed">A estratégia orienta tudo. Se a prioridade for vender, organizamos o comercial. Se for operar melhor, estruturamos processos. Quando fizer sentido, desenvolvemos marca, site, conteúdo ou tecnologia.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="border-t border-[#56615d] pt-4"><h3 className="text-xl font-semibold mb-2">Gestão e estratégia comercial</h3><p className="text-[#b1bdb8] text-sm leading-relaxed">Planejamento, organização da operação, indicadores, processos de vendas e apoio à estruturação de acordos comerciais, com validação jurídica por advogado.</p></div>
            <div id="studio" className="scroll-mt-28 border-t border-[#56615d] pt-4"><span id="gap-percepcao" className="scroll-mt-28"/><h3 className="text-xl font-semibold mb-2">Marca, marketing e presença digital</h3><p className="text-[#b1bdb8] text-sm leading-relaxed mb-3">Identidade visual e criação de sites em Indaiatuba e Campinas, conforme as necessidades comerciais.</p><div className="flex flex-wrap gap-x-4 gap-y-2 text-sm underline underline-offset-4"><Link to="/branding/">Identidade visual</Link><Link to="/sites/">Sites</Link><Link to="/seo-geo/">Google e buscas com IA</Link><Link to="/redes-sociais/">Redes sociais</Link></div></div>
            <div className="border-t border-[#56615d] pt-4"><h3 className="text-xl font-semibold mb-2">Assistentes de IA e automação</h3><p className="text-[#b1bdb8] text-sm leading-relaxed mb-3">Atendimento, orçamentos, consulta a documentos e organização de tarefas com soluções personalizadas.</p><a href="/intelligence/" className="text-brand-cyan underline underline-offset-4 text-sm">Ver exemplos de aplicação ↗</a></div>
          </div>
          <p className="text-[#b1bdb8] text-sm mt-7">Também atendemos demandas pontuais, sem obrigatoriedade de contratar uma consultoria completa.</p>
        </div>
      </section>

      <section id="cases" className="scroll-mt-28 py-12 md:py-20 bg-brand-warm border-t border-brand-line">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight">Conheça trabalhos já realizados</h2>
          <p className="text-brand-muted mt-3 mb-6">Projetos de marca e presença digital desenvolvidos para clientes reais.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {projects.map(project => <Link key={project.slug} to={`/portfolio/${project.slug}/`} className="border border-brand-line p-4 flex items-center justify-between gap-4 hover:bg-brand-mineral"><span><strong className="block">{project.client}</strong><span className="text-sm text-brand-muted">{project.category}</span></span><span aria-hidden="true">↗</span></Link>)}
          </div>
          <Link to="/portfolio/" className="project-detail-link inline-block mt-6">Ver portfólio completo ↗</Link>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-muted"><Link className="underline" to="/blog/identidade-visual-precos/">Investimento em identidade visual</Link><Link className="underline" to="/blog/quanto-custa-site-indaiatuba/">Investimento em sites</Link></div>
        </div>
      </section>
      {/* 6. BRUNO / VISÃO ESTRATÉGICA E COMERCIAL */}
      <BrunoSection />

      {/* 7. PRESENÇA REGIONAL / INDAIATUBA */}
      <section id="regional" className="scroll-mt-28 py-8 bg-brand-warm border-t border-brand-line"><div className="container mx-auto px-6"><p className="text-brand-muted">Base em Indaiatuba, SP. Atendimento a Campinas e região e projetos remotos em todo o Brasil.</p></div></section>

      {/* FAQ visível e alinhado ao schema da página */}
      <section className="py-12 md:py-20 bg-brand-mineral text-brand-ink border-t border-brand-line">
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
