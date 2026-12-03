import { site } from "@/site.config";
import { Head, Section, Tiles } from "./ui";
import { Icon } from "./Icons";

// «Что вас может беспокоить»: прямые ответы на типичные страхи клиента.
export function Fears() {
  const f = site.fears;
  return (
    <Section id="fears" label={f.title} className="border-t border-line">
      <Head title={f.title} text={f.text} />
      <div className="wrap">
        <Tiles cols="[--n:1] md:[--n:2] lg:[--n:3]">
          {f.items.map((it) => (
            <li key={it.fear} className="flex gap-3.5 rounded-[20px] border border-line bg-surface p-4 md:p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-surface-2"><Icon name={it.icon} size={24} /></span>
              <div>
                <h3 className="text-[17px] leading-snug md:text-[19px]">{it.fear}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted md:text-[15px]">{it.answer}</p>
              </div>
            </li>
          ))}
        </Tiles>
      </div>
    </Section>
  );
}
