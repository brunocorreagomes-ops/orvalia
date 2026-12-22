export const entityGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://orvalia.com.br/#organization",
      "name": "Orvalia Studio",
      "alternateName": "Orvalia Consultoria Empresarial",
      "slogan": "Organize a operação. Venda melhor.",
      "url": "https://orvalia.com.br/",
      "logo": "https://orvalia.com.br/brand/v12e/orvalia-wordmark-light.svg",
      "image": "https://orvalia.com.br/social/orvalia-preview-v1.jpg",
      "description": "Consultoria empresarial e comercial, gestão, marca, marketing, sites e automação, com base em Indaiatuba e atendimento a Campinas e todo o Brasil.",
      "telephone": "+55 19 99236-4061",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Indaiatuba",
        "addressRegion": "SP",
        "addressCountry": "BR"
      },
      "founder": {
        "@id": "https://orvalia.com.br/#founder"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Indaiatuba"
        },
        {
          "@type": "City",
          "name": "Campinas"
        },
        {
          "@type": "City",
          "name": "Itu"
        },
        {
          "@type": "City",
          "name": "Salto"
        },
        {
          "@type": "City",
          "name": "Sorocaba"
        },
        {
          "@type": "City",
          "name": "Jundiaí"
        },
        {
          "@type": "State",
          "name": "São Paulo"
        },
        {
          "@type": "Country",
          "name": "Brasil"
        }
      ],
      "knowsAbout": [
        "Consultoria comercial",
        "Gestão empresarial",
        "Organização de processos",
        "Marketing e presença digital",
        "Automação empresarial",
        "Inteligência artificial",
        "Identidade visual",
        "Criação de sites",
        "SEO local e técnico"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Serviços da Orvalia",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Consultoria comercial",
              "url": "https://orvalia.com.br/consultoria-comercial/",
              "description": "Acompanhamento de orçamentos e oportunidades de venda.",
              "provider": {
                "@id": "https://orvalia.com.br/#organization"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Gestão empresarial",
              "url": "https://orvalia.com.br/gestao-empresarial/",
              "description": "Organização de processos, responsabilidades e rotinas.",
              "provider": {
                "@id": "https://orvalia.com.br/#organization"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Marca, marketing e sites",
              "url": "https://orvalia.com.br/marketing-digital/",
              "description": "Identidade visual, sites e presença digital.",
              "provider": {
                "@id": "https://orvalia.com.br/#organization"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Automação e inteligência artificial",
              "url": "https://orvalia.com.br/automacao-empresarial/",
              "description": "Automação de tarefas repetitivas e organização de informações.",
              "provider": {
                "@id": "https://orvalia.com.br/#organization"
              }
            }
          }
        ]
      },
      "sameAs": [
        "https://www.instagram.com/orvalia.studio",
        "https://www.linkedin.com/company/orvalia"
      ],
      "email": "orvaliastudio@gmail.com"
    },
    {
      "@type": "Person",
      "@id": "https://orvalia.com.br/#founder",
      "name": "Bruno Correa Gomes",
      "sameAs": [
        "https://www.linkedin.com/in/bruno-correa-gomes/"
      ],
      "jobTitle": "Diretor Estratégico & Fundador",
      "worksFor": {
        "@id": "https://orvalia.com.br/#organization"
      },
      "description": "Fundador da Orvalia Studio, com 18 anos de experiência no setor financeiro e atuação em gestão comercial e liderança regional.",
      "alumniOf": [
        {
          "@type": "CollegeOrUniversity",
          "name": "Fundação Getulio Vargas (FGV)"
        },
        {
          "@type": "CollegeOrUniversity",
          "name": "ESAMC"
        }
      ],
      "knowsAbout": [
        "Estratégia Comercial",
        "Inteligência de Mercado",
        "Brand Strategy",
        "UX/CRO",
        "Generative Engine Optimization (GEO)"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://orvalia.com.br/#website",
      "url": "https://orvalia.com.br/",
      "name": "Orvalia Studio",
      "publisher": {
        "@id": "https://orvalia.com.br/#organization"
      },
      "inLanguage": "pt-BR"
    }
  ]
};
export const organization = entityGraph['@graph'][0];
export const founder = entityGraph['@graph'][1];
