import type { Metadata } from "next";
import { site } from "@/site.config";
import { JsonLd, PageHero } from "@/components/ui";
import { Services } from "@/components/Services";
import { Fears } from "@/components/Fears";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Booking } from "@/components/Booking";
import { crumbsLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Услуги и цены на детейлинг ${site.cityIn}`,
  description: `Полировка, керамика, химчистка салона, удаление вмятин без покраски, кузовной ремонт. ${site.fullName}, ${site.address}.`,
  alternates: { canonical: "/uslugi" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={crumbsLd([{ name: "Услуги и цены", path: "/uslugi" }])} />
      <PageHero crumbs={[{ label: "Главная", href: "/" }, { label: "Услуги и цены" }]} title="Услуги и цены" text="Нажмите на услугу, чтобы узнать, что входит и как проходит работа. Цену называем после осмотра или по фото." />
      <Services head={false} />
      <CtaBand {...site.cta.afterServices} />
      <Fears />
      <Faq />
      <Booking />
    </>
  );
}
