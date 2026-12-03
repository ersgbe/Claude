import { site } from "@/site.config";
import { Icon } from "./Icons";

// Предложение в четырёх фразах сразу под первым экраном: отвечает на вопрос «почему именно они».
export function Usp() {
  return (
    <section aria-label="Наши условия" className="border-b border-line py-6 md:py-10">
      <ul className="wrap grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-8">
        {site.usp.map((u) => (
          <li key={u.title} className="flex flex-col gap-2.5 md:flex-row md:gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-surface-2"><Icon name={u.icon} size={24} /></span>
            <div>
              <h3 className="text-[15px] leading-tight md:text-[17px]">{u.title}</h3>
              <p className="mt-1 text-[13px] leading-snug text-muted md:text-[14px]">{u.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
