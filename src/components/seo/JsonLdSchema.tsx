import { cartoesAceitos, contato } from "@/data/contatos";
import { produtos } from "@/data/catalogo";
import { regioes } from "@/data/regioes";
import { palavrasChave, site } from "@/data/site";

export function JsonLdSchema() {
  const imageUrl = site.url
    ? `${site.url}/images/og-cassio-festas.jpg`
    : "/images/og-cassio-festas.jpg";
  const logoUrl = site.url
    ? `${site.url}/images/logo-cassio-festas.png`
    : "/images/logo-cassio-festas.png";

  const business = {
    "@type": ["LocalBusiness", "PartyEquipmentRental"],
    "@id": site.url ? `${site.url}/#negocio` : "#negocio",
    additionalType: "https://schema.org/PartyEquipmentRental",
    name: site.name,
    alternateName: "Cássio Festas e Eventos",
    description: site.description,
    slogan: site.tagline,
    ...(site.url ? { url: `${site.url}/` } : {}),
    image: imageUrl,
    logo: logoUrl,
    email: contato.email,
    telephone: contato.phones[0].tel,
    sameAs: contato.socials.map((social) => social.href),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Planaltina",
      addressRegion: "DF",
      addressCountry: "BR",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Distrito Federal" },
      { "@type": "AdministrativeArea", name: "Entorno de Goiás" },
      ...regioes.map((regiao) => ({
        "@type": "City",
        name: regiao.name,
        addressRegion: regiao.uf,
        addressCountry: "BR",
      })),
    ],
    contactPoint: contato.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.tel,
      contactType: "customer service",
      availableLanguage: "Portuguese",
    })),
    paymentAccepted: cartoesAceitos.join(", "),
    knowsAbout: palavrasChave,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Catálogo de locação Cássio Festas",
      itemListElement: produtos.map((produto) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: produto.name,
          description: produto.description,
          category: "Locação de brinquedos e estrutura para festas",
          ...(produto.image ? { image: produto.image } : {}),
        },
      })),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": site.url ? `${site.url}/#site` : "#site",
    name: site.name,
    description: site.description,
    inLanguage: "pt-BR",
    ...(site.url ? { url: `${site.url}/` } : {}),
    publisher: { "@id": site.url ? `${site.url}/#negocio` : "#negocio" },
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [business, website],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
