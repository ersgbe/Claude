import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findService, site } from "@/site.config";
import { rub } from "@/lib/utils";
import { crumbsLd } from "@/lib/seo";
import { Head, JsonLd, Section, Tiles } from "@/components/ui";
import { ServiceHero } from "@/components/ServiceHero";
import { Includes } from "@/components/Includes";
import { SignsCare } from "@/components/SignsCare";
import { Packs } from "@/components/Packs";
import { Steps } from "@/components/Steps";
import { Faq } from "@/components/Faq";
import { Booking } from "@/components/Booking";
import { ServiceCard } from "@/components/ServiceCard";
import { CtaBand } from "@/components/CtaBand";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = findService((await params).slug);
  if (!s) return {};
  const title = `${s.title} ${site.cityIn}${s.from ? `: цена от ${rub(s.from)}` : ""}`;
  return {
    title,
    description: `${s.intro}`.slice(0, 165),
    alternates: { canonical: `/uslugi/${s.slug}` },
    openGraph: { title, images: [{ url: s.image }] },
  };
}

export default async function Page({ params }: Props) {
  const s = findService((await params).slug);
  if (!s) notFound();
  const others = site.services.filter((x) => x.slug !== s.slug);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.intro,
    url: `${site.url}/uslugi/${s.slug}`,
    image: `${site.url}${s.image}`,
    areaServed: site.city,
    provider: { "@id": `${site.url}/#business` },
    ...(s.packages.some((p) => p.price) ? { offers: s.packages.filter((p) => p.price).map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "RUB" })) } : {}),
  };

  return (
    <>
      <JsonLd data={ld} />
      <JsonLd data={crumbsLd([{ name: "Услуги и цены", path: "/uslugi" }, { name: s.title, path: `/uslugi/${s.slug}` }])} />
      <ServiceHero s={s} />
      {s.packages.length > 0 && <Packs id="packages" items={s.packages} title="Варианты" text="Точную цену называем после осмотра или по фото." service={s.title} />}
      <Includes items={s.includes} />
      <SignsCare signs={s.signs} care={s.care} />
      <Steps items={s.process} title="Как делаем" />
      <CtaBand title="Не уверены, что вам это нужно?" text="Пришлите фото машины. Честно скажем, нужна ли эта услуга, и назовём цену." service={s.title} />
      <Faq items={[...s.faq, ...site.faq.slice(1, 3)]} />
      <Section label="Другие услуги" className="border-t border-line">
        <Head title="Другие услуги" />
        <div className="wrap">
          <Tiles cols="[--n:2] md:[--n:3] lg:[--n:5]">
            {others.map((o, i) => {
              // колонок: телефон 2, планшет 3, компьютер 5. Растянутая карточка шире соседей, поэтому меняем пропорцию
              const n = others.length;
              const wide = [n % 2 === 1 && i === n - 1 && "max-md:aspect-[8/5]", n % 3 === 2 && i >= n - 2 && "md:max-lg:aspect-[6/5]"].filter(Boolean).join(" ");
              return <li key={o.slug}><ServiceCard s={o} sizes="(min-width: 1024px) 240px, 50vw" className={wide} /></li>;
            })}
          </Tiles>
        </div>
      </Section>
      <Booking service={s.title} />
    </>
  );
}
