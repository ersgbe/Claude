import { site } from "@/site.config";
import { Head, Section, Tiles } from "./ui";
import { Icon } from "./Icons";

// Что клиент получает на руки: документы и гарантии вместо обещаний на словах.
export function Docs() {
  const d = site.docs;
  return (
    <Section id="docs" label={d.title} className="border-t border-line">
      <Head title={d.title} text={d.text} />
      <div className="wrap">
        <Tiles cols="[--n:2] lg:[--n:3]">
          {d.items.map((it) => (
            <li key={it.title} className="flex flex-col gap-3 rounded-[18px] border border-line bg-surface p-3.5 md:p-6">
              <span className="grid h-11 w-11 place-items-center rounded-[13px] bg-surface-2"><Icon name={it.icon} size={24} /></span>
              <div>
                <h3 className="text-[16px] leading-tight md:text-[19px]">{it.title}</h3>
                <p className="mt-1.5 text-[13px] leading-snug text-muted md:text-[15px] md:leading-relaxed">{it.text}</p>
              </div>
            </li>
          ))}
        </Tiles>
      </div>
    </Section>
  );
}
