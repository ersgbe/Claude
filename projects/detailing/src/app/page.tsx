import { site } from "@/site.config";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Works } from "@/components/Works";
import { Steps } from "@/components/Steps";
import { Calculator } from "@/components/Calculator";
import { CtaBand } from "@/components/CtaBand";
import { Fears } from "@/components/Fears";
import { Compare } from "@/components/Compare";
import { Docs } from "@/components/Docs";
import { Packs } from "@/components/Packs";
import { JsonLd } from "@/components/ui";
import { Reviews } from "@/components/Reviews";
import { Faq } from "@/components/Faq";
import { Booking } from "@/components/Booking";
import { Contacts } from "@/components/Contacts";

// JSON-LD: автомойка/детейлинг, услуги и вопросы. Берётся из site.config.ts.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["AutoWash", "LocalBusiness"],
      "@id": `${site.url}/#business`,
      name: site.name,
      description: `${site.tagline} ${site.cityIn}`,
      url: site.url,
      telephone: site.phone,
      image: `${site.url}/images/og.jpg`,
      hasMap: site.mapUrl,
      priceRange: "₽₽",
      address: { "@type": "PostalAddress", streetAddress: site.addressFull, addressLocality: site.city, addressCountry: "RU" },
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: site.hoursSchema.days, opens: site.hoursSchema.opens, closes: site.hoursSchema.closes },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Услуги",
        itemListElement: site.services.map((s) => ({
          "@type": "Offer",
          priceSpecification: { "@type": "PriceSpecification", minPrice: s.from, priceCurrency: "RUB" },
          itemOffered: { "@type": "Service", name: s.title, description: s.text, url: `${site.url}/uslugi/${s.slug}` },
        })),
      },
    },
    { "@type": "WebSite", "@id": `${site.url}/#site`, url: site.url, name: site.name, inLanguage: "ru" },
    {
      "@type": "FAQPage",
      mainEntity: site.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      {/* Порядок: предложение → услуги и цены → доказательства → цена → снятие сомнений → запись. После крупных блоков призыв */}
      <Hero />
      <Services />
      <CtaBand {...site.cta.afterServices} />
      <Works limit={4} />
      <Reviews />
      <Calculator />
      <Packs id="bundles" items={site.bundles} title="Комплексы" text="Несколько услуг за один визит. Выходит дешевле, чем по отдельности." />
      <Compare />
      <Docs />
      <Steps />
      <Fears />
      <CtaBand {...site.cta.afterFears} />
      <Faq />
      <Booking />
      <Contacts />
    </>
  );
}
