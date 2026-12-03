import { Camera } from "lucide-react";
import { site } from "@/site.config";
import { cn } from "@/lib/utils";
import { button } from "./ui";

// Короткая полоса с призывом после крупного блока: человек дочитал и готов действовать.
// Два пути: прислать фото (без звонка) или оставить номер.
export function CtaBand({ title, text, service }: { title: string; text: string; service?: string }) {
  const wa = `${site.whatsapp}?text=${encodeURIComponent(site.photoText + (service ? `(услуга: ${service}) ` : ""))}`;
  return (
    <section aria-label={title} className="py-4 md:py-6">
      <div className="wrap">
        <div className="gap-6 rounded-[22px] border border-line bg-surface p-4 md:flex md:items-center md:justify-between md:p-7">
          <div className="max-w-[560px]">
            <h2 className="text-[20px] leading-tight md:text-[26px]">{title}</h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-muted md:text-[15px]">{text}</p>
          </div>
          <div className="mt-4 grid shrink-0 grid-cols-2 gap-2 md:mt-0 md:flex">
            <a href={wa} target="_blank" rel="noopener" className={cn(button({ variant: "ghost" }), "min-w-0 px-3 md:px-5")}><Camera size={17} aria-hidden /> Прислать фото</a>
            <a href="#booking" className={cn(button(), "min-w-0 px-3 md:px-5")}>Оставить номер</a>
          </div>
        </div>
      </div>
    </section>
  );
}
