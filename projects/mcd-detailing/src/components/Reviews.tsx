import { ExternalLink } from "lucide-react";
import { site } from "@/site.config";
import { cn } from "@/lib/utils";
import { button, Head, Section } from "./ui";
import { Rating } from "./Rating";

// Отзывы клиентов: рейтинг и ссылка на карточку студии. Тексты отзывов сюда не копируем,
// пока владелец не разрешит и не пришлёт настоящие.
export function Reviews() {
  return (
    <Section id="reviews" label="Отзывы" className="border-t border-line">
      <Head title="Отзывы клиентов" text="Настоящие отзывы и оценки лежат на картах. Читайте там, мы ничего не правим." />
      <div className="wrap">
        <div className="flex flex-col gap-4 rounded-[22px] border border-line bg-surface p-4 md:flex-row md:items-center md:justify-between md:p-7">
          <div>
            <p className="tnum font-display text-[40px] leading-none text-accent md:text-[56px]">{site.rating.value}</p>
            <Rating className="mt-3 text-[14px]" />
          </div>
          <a href={site.rating.url} target="_blank" rel="noopener" className={cn(button({ size: "lg" }), "w-full md:w-auto")}>Читать отзывы на Яндекс Картах <ExternalLink size={17} aria-hidden /></a>
        </div>
      </div>
    </Section>
  );
}
