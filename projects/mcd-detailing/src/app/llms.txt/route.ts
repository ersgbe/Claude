import { site } from "@/site.config";
import { rub } from "@/lib/utils";

// Короткое описание бизнеса для ИИ-поиска (ChatGPT, Perplexity). Собирается из site.config.ts.
export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${site.fullName} (${site.name})`,
    `> ${site.tagline} ${site.cityIn}. ${site.services.map((s) => s.title.toLowerCase()).join(", ")}.`,
    "",
    `Адрес: ${site.addressFull}`,
    `Телефон: ${site.phone}`,
    `Часы работы: ${site.hours}`,
    "",
    "## Услуги и цены",
    ...site.services.map((s) => `- [${s.title}](${site.url}/uslugi/${s.slug}): ${s.from ? `от ${rub(s.from)}` : "цена по осмотру"}${s.time ? `, срок ${s.time}` : ""}. ${s.text}`),
    "",
    "## Условия",
    "- Точную цену называем после осмотра или по фото.",
    "- Запись по телефону, в WhatsApp и на сайте.",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
