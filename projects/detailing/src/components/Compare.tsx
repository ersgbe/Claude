import Link from "next/link";
import { Check, X } from "lucide-react";
import { site } from "@/site.config";
import { Head, Section } from "./ui";

// Сравнение воска, керамики и плёнки: помогает выбрать и снимает подозрение «это развод».
// «Да» и «Нет» рисуем значками, остальное текстом. Таблица без прокрутки: три колонки делят ширину.
const cell = (v: string) =>
  v === "Да" ? <Check size={20} className="text-accent" aria-label="Да" /> :
  v === "Нет" ? <X size={20} className="text-muted/70" aria-label="Нет" /> :
  <span className="text-[12px] leading-tight md:text-[15px]">{v}</span>;

export function Compare() {
  const c = site.compare;
  return (
    <Section id="compare" label={c.title} className="border-t border-line">
      <Head title={c.title} text={c.text} />
      <div className="wrap">
        <div className="overflow-hidden rounded-[20px] border border-line bg-surface">
          <div role="table" aria-label={c.title} className="grid grid-cols-[minmax(0,1.05fr)_repeat(3,minmax(0,1fr))] text-center">
            <div role="row" className="contents">
              <span role="columnheader"><span className="sr-only">Что сравниваем</span></span>
              {c.cols.map((col) => (
                <Link key={col.name} role="columnheader" href={`/uslugi/${col.slug}`} className="border-l border-line px-1 py-3 font-display text-[13px] transition hover:text-accent md:py-4 md:text-[17px]">{col.name}</Link>
              ))}
            </div>
            {c.rows.map((r) => (
              <div key={r.label} role="row" className="contents">
                <span role="rowheader" className="border-t border-line px-2.5 py-3 text-left text-[12px] leading-tight text-muted md:px-5 md:py-4 md:text-[14px]">{r.label}</span>
                {r.v.map((v, i) => (
                  <span key={i} role="cell" className="grid place-items-center border-l border-t border-line px-1 py-3 md:py-4">{cell(v)}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-muted md:mt-5 md:text-[15px]">{c.note}</p>
      </div>
    </Section>
  );
}
