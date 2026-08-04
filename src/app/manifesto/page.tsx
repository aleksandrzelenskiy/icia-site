import type { Metadata } from "next";
import Link from "next/link";

import BlogSiteHeader from "@/components/layout/BlogSiteHeader";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Манифест ICIA — профессиональная ассоциация участников рынка сотовой инфраструктуры",
  description:
    "Манифест ICIA: единые стандарты качества и безопасности, прозрачные процессы, поддержка профессионального сообщества и цифровая платформа для участников рынка строительства и модернизации объектов сотовой связи."
};

const manifestoParagraphs = [
  "ICIA — профессиональная ассоциация участников рынка строительства, модернизации и обслуживания объектов сотовой связи.",
  "Мы объединяем региональные организации, проектировщиков, монтажников, инженеров, координаторов и других специалистов, которые каждый день выполняют реальные задачи на объектах связи.",
  "Эта работа требует опыта, ответственности, дисциплины и доверия. От качества проектирования, монтажа, приемки, логистики и координации зависит не только срок выполнения проекта, но и безопасность людей, надежность инфраструктуры и репутация всех участников процесса.",
  "Мы создаем ICIA, чтобы у профессионалов отрасли было общее пространство для работы, развития и поддержки.",
  "Сегодня многие процессы остаются разрозненными: задачи ведутся в чатах, требования отличаются от проекта к проекту, документы и фотоотчеты теряются, замечания фиксируются вручную, а исполнители и организации часто остаются один на один с проблемами.",
  "ICIA предлагает другой подход.",
  "Мы формируем профессиональное сообщество, где участники работают по понятным правилам, используют единые стандарты качества и безопасности, накапливают подтвержденный опыт и могут опираться на поддержку ассоциации.",
  "В центре этой среды — цифровая платформа WS ICIA. Она помогает организациям и исполнителям управлять проектами, объектами, задачами, документами, оборудованием, фотоотчетами, замечаниями и приемкой в едином рабочем пространстве.",
  "Для организаций ICIA — это способ выстроить более прозрачное управление проектами, усилить контроль качества и безопасности, упорядочить работу с исполнителями и повысить доверие со стороны заказчиков.",
  "Для исполнителей ICIA — это возможность работать по понятным требованиям, фиксировать свой опыт, развивать профессиональный профиль, получать поддержку сообщества и участвовать в более зрелой системе взаимодействия.",
  "Мы верим, что сильная отрасль строится не только на технологиях, но и на людях. На специалистах, которые умеют работать ответственно. На организациях, которые готовы развивать стандарты. На сообществе, где опыт передается, ошибки разбираются, безопасность становится нормой, а качество подтверждается делом.",
  "ICIA — не биржа случайных исполнителей и не инструмент демпинга. Мы не устанавливаем цены, не распределяем регионы и не заменяем обязательные требования законодательства, охраны труда, договоров или СРО там, где они применимы.",
  "Мы создаем профессиональную среду, в которой участники рынка могут работать прозрачнее, безопаснее и эффективнее.",
  "Мы приглашаем к участию тех, кто хочет не просто выполнять отдельные задачи, а вместе формировать более зрелый и надежный рынок телеком-инсталляций.",
  "ICIA — единые стандарты, безопасные работы, прозрачные процессы и профессиональное сообщество для участников рынка сотовой инфраструктуры."
];

export default function ManifestoPage() {
  return (
    <div className="min-h-screen">
      <BlogSiteHeader />

      <main className="mx-auto w-full max-w-4xl px-6 pb-20 pt-32 sm:pt-36">
        <section className="glass rounded-[34px] p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-mutedForeground">
            Манифест ICIA
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Профессиональная ассоциация участников рынка сотовой инфраструктуры
          </h1>
          <div className="mt-8 space-y-5 text-base leading-8 text-mutedForeground sm:text-lg">
            {manifestoParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="glass mt-10 rounded-[34px] p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-mutedForeground">
            Стать частью ICIA
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Присоединяйтесь к ассоциации
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-mutedForeground sm:text-lg">
            Присоединяйтесь к ассоциации, чтобы работать по понятным стандартам, развивать
            профессиональную репутацию и участвовать в формировании более зрелой отраслевой среды.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="/#contact">Стать участником ICIA</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/#contact">Запросить пилот для организации</a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5 bg-white/70 dark:border-white/10 dark:bg-[#0b1224]">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.2em] text-mutedForeground">ICIA</p>
            <p className="text-sm leading-7 text-mutedForeground">
              Профессиональная ассоциация участников рынка строительства, модернизации и
              обслуживания объектов сотовой связи.
            </p>
          </div>
          <div className="space-y-2 text-sm text-mutedForeground">
            <p className="text-xs uppercase tracking-[0.2em]">Навигация</p>
            <Link href="/#about" className="block hover:text-foreground">
              О ICIA
            </Link>
            <Link href="/#mission" className="block hover:text-foreground">
              Манифест
            </Link>
            <Link href="/#platform" className="block hover:text-foreground">
              Платформа
            </Link>
            <Link href="/#geography" className="block hover:text-foreground">
              География
            </Link>
            <Link href="/#contact" className="block hover:text-foreground">
              Контакты
            </Link>
            <Link href="/en/manifesto" className="block hover:text-foreground">
              English version
            </Link>
          </div>
          <div className="space-y-2 text-sm text-mutedForeground">
            <p className="text-xs uppercase tracking-[0.2em]">Правовая оговорка</p>
            <p className="text-xs leading-6">
              ICIA не заменяет обязательные требования законодательства, договорные обязательства,
              государственные разрешения, СРО-допуски, требования охраны труда или иные обязательные
              процедуры там, где они применимы. Ассоциация развивает профессиональные стандарты
              взаимодействия и цифровые инструменты для участников отрасли.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
