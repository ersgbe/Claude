import { cn } from "@/lib/utils";

// Свои иконки сайта: одна толщина линии, скруглённые концы, один кремовый акцент в каждой.
// Нарисованы под этот сайт, чтобы не выглядеть как стандартный набор.
const paths = {
  // цена: бирка с точкой
  tag: (<><path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-7.4 7.4a1 1 0 0 1-1.4 0L3.8 12.9a1 1 0 0 1-.3-.7Z" /><circle cx="8.2" cy="8.2" r="1.4" className="accent" /></>),
  // фотоотчёт: объектив
  lens: (<><rect x="3" y="6.5" width="18" height="13" rx="3.2" /><path d="M8.5 6.5 9.6 4.5h4.8l1.1 2" /><circle cx="12" cy="13" r="3.4" /><circle cx="12" cy="13" r="1" className="accent" /></>),
  // гарантия: щит с галочкой
  shield: (<><path d="M12 3.2 19 6v5.4c0 4.4-2.9 7.8-7 9.6-4.1-1.8-7-5.2-7-9.6V6l7-2.8Z" /><path d="m8.8 12.2 2.3 2.3 4.2-4.5" className="accent" /></>),
  // скорость ответа: часы
  clock: (<><circle cx="12" cy="12" r="8.6" /><path d="M12 7.2V12l3.2 2" className="accent" /></>),
  // царапины: панель кузова с косыми штрихами
  scratch: (<><path d="M3.5 17.5c1-5 4.8-9 9.5-9.5 3-.3 5.5.3 7.5 1.5v8.5H3.5Z" /><path d="m8.5 15.5 5-5" className="accent" /><path d="m12 16.5 4-4" /></>),
  // новая машина: блеск
  sparkle: (<><path d="m11 3.5 1.7 4.8 4.8 1.7-4.8 1.7L11 16.5l-1.7-4.8L4.5 10l4.8-1.7L11 3.5Z" /><path d="m18.5 15.5.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" className="accent" /></>),
  // сколы: точка удара с лучами
  chip: (<><circle cx="12" cy="12" r="2" className="accent" /><path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4M6 6l2.8 2.8M15.2 15.2 18 18M18 6l-2.8 2.8M8.8 15.2 6 18" /></>),
  // салон: сиденье
  seat: (<><path d="M8 3.5h4.2a1.5 1.5 0 0 1 1.5 1.3l1 8.7H8V3.5Z" /><path d="M8 13.5H18a1.5 1.5 0 0 1 1.5 1.5v2.5H8" /><path d="M6 20.5h14" className="accent" /></>),
  // продажа: ключ
  key: (<><circle cx="8" cy="12" r="3.6" /><circle cx="8" cy="12" r="0.9" className="accent" /><path d="M11.6 12H21M18 12v3.2M15 12v2.4" /></>),
  // мойка: капля
  drop: (<><path d="M12 3.4s6 6.2 6 10.8a6 6 0 0 1-12 0c0-4.6 6-10.8 6-10.8Z" /><path d="M9 14.6a3 3 0 0 0 2.6 2.7" className="accent" /></>),
  // документ: акт, смета
  doc: (<><path d="M6.5 3.5h7l4 4v13h-11v-17Z" /><path d="M13.5 3.5v4h4" /><path d="M9.2 12.5h5.6M9.2 16h3.6" className="accent" /></>),
  // не знаю: вопрос
  question: (<><circle cx="12" cy="12" r="8.6" /><path d="M9.6 9.6a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.2 1-1.2 1.9" /><circle cx="12" cy="16.8" r="0.5" className="accent" /></>),
  // закрытый бокс: домик с замком
  home: (<><path d="M3.5 11 12 4l8.5 7v8.5h-17V11Z" /><rect x="9.4" y="12.4" width="5.2" height="4.4" rx="1" className="accent" /><path d="M10.4 12.4v-1a1.6 1.6 0 0 1 3.2 0v1" className="accent" /></>),
} as const;

export type IconName = keyof typeof paths;
export const iconNames = Object.keys(paths) as IconName[];

export function Icon({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  const body = paths[(name in paths ? name : "sparkle") as IconName];
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden
      className={cn("shrink-0 text-fg [&_.accent]:text-accent [&_*]:stroke-current", className)}
      strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"
    >
      {body}
    </svg>
  );
}
