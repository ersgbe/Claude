"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Camera } from "lucide-react";
import { findService, site } from "@/site.config";
import { cn, rub } from "@/lib/utils";
import { prefillLead } from "@/lib/lead";
import { button, Head, Section, Tiles } from "./ui";
import { Icon } from "./Icons";

// «Что нужно вашей машине?»: для тех, кто видит проблему, но не знает, какая услуга нужна.
// Выбор симптома даёт услугу, цену и честное объяснение, почему именно она.
export function Chooser({ border = true }: { border?: boolean }) {
  const [i, setI] = useState<number | null>(null);
  const c = site.chooser;
  const item = i === null ? null : c.items[i];
  const svc = item?.slug ? findService(item.slug) : undefined;

  return (
    <Section id="choose" label={c.title} className={border ? "border-t border-line" : "pt-8 md:pt-12"}>
      <Head title={c.title} text={c.text} />
      <div className="wrap">
        <Tiles cols="[--n:2] lg:[--n:4]">
          {c.items.map((it, n) => (
            <li key={it.problem}>
              <button
                type="button" aria-pressed={i === n} onClick={() => setI(i === n ? null : n)}
                className={cn(
                  "flex h-full min-h-[104px] w-full flex-col items-start justify-between gap-3 rounded-[18px] border p-3.5 text-left transition md:p-5",
                  i === n ? "border-accent/60 bg-accent/10" : "border-line bg-surface hover:border-white/20",
                )}
              >
                <Icon name={it.icon} size={26} />
                <span className="text-[14px] font-medium leading-snug md:text-[16px]">{it.problem}</span>
              </button>
            </li>
          ))}
        </Tiles>

        <div aria-live="polite" className="mt-3 md:mt-5">
          <AnimatePresence mode="wait" initial={false}>
            {item ? (
              <motion.div
                key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}
                className="rounded-[20px] border border-accent/30 bg-surface p-4 md:p-7"
              >
                <p className="text-[13px] text-muted">Подойдёт</p>
                <h3 className="mt-1 text-[22px] md:text-[28px]">{svc ? svc.title : "Подскажем по фото"}</h3>
                <p className="mt-3 max-w-[640px] text-[15px] leading-relaxed text-fg/85">{item.why}</p>
                {svc && (
                  <p className="tnum mt-3 text-[15px] text-fg/80">
                    <span className="font-display text-[20px] text-accent">от {rub(svc.from)}</span>, срок {svc.time}
                  </p>
                )}
                <div className="mt-5 grid gap-2 sm:flex">
                  {svc ? (
                    <>
                      <a href="#booking" onClick={() => prefillLead({ service: svc.title, comment: `Выбрал по симптому: ${item.problem}` })} className={button({ size: "lg" })}>Записаться</a>
                      <Link href={`/uslugi/${svc.slug}`} className={button({ variant: "ghost", size: "lg" })}>Подробнее об услуге <ArrowRight size={17} aria-hidden /></Link>
                    </>
                  ) : (
                    <>
                      <a href={`${site.whatsapp}?text=${encodeURIComponent(site.photoText)}`} target="_blank" rel="noopener" className={button({ size: "lg" })}><Camera size={18} aria-hidden /> Прислать фото в WhatsApp</a>
                      <a href="#booking" className={button({ variant: "ghost", size: "lg" })}>Оставить номер</a>
                    </>
                  )}
                </div>
              </motion.div>
            ) : (
              <p className="px-1 text-[14px] text-muted">Нажмите на то, что похоже на вашу машину.</p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
