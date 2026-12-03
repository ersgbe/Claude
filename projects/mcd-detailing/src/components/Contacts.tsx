import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { site } from "@/site.config";
import { cn } from "@/lib/utils";
import { button, Section } from "./ui";
import { OpenStatus } from "./OpenStatus";

// Как найти студию: адрес, часы работы, телефон, маршрут. Фото и описание дороги добавляются, когда владелец их пришлёт.
export function Contacts() {
  return (
    <Section id="contacts" label="Как добраться" className="border-t border-line">
      <div className="wrap grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
        <div>
          <h2 className="text-[28px] sm:text-[36px] lg:text-[46px]">Как добраться</h2>
          <p className="mt-2 max-w-[440px] text-[15px] leading-relaxed text-muted">Студия на Сколковском шоссе, первый этаж. Приезжайте к назначенному времени, мы вас ждём.</p>
        </div>
        <div className="rounded-[22px] border border-line bg-surface p-4 md:p-7">
          <ul className="space-y-3 text-[15px] text-fg/90">
            <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />{site.addressFull}</li>
            <li className="flex gap-3"><Clock size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />{site.hours}</li>
            <li className="pl-[30px] text-[14px]"><OpenStatus /></li>
            <li className="flex gap-3"><Phone size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden /><a href={`tel:${site.phoneHref}`} className="tnum transition hover:text-accent">{site.phone}</a></li>
          </ul>
          <a href={site.mapUrl} target="_blank" rel="noopener" className={cn(button({ size: "lg" }), "mt-5 w-full sm:w-auto")}><Navigation size={18} aria-hidden /> Построить маршрут</a>
        </div>
      </div>
    </Section>
  );
}
