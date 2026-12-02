// Adapted for the R7 course by Роман Иголь.
import { Separator } from '@/components/ui/separator'
import BrandMark from './BrandMark'

export default function SiteFooter() {
  return (
    <footer className="border-t bg-black">
      <div className="site-container py-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a
              className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href="#top"
            >
              <BrandMark />
            </a>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Учебный шаблон R7 для создания сайтов и приложений с ИИ.
            </p>
          </div>
          <nav
            className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm"
            aria-label="Навигация в подвале"
          >
            <a
              className="text-muted-foreground hover:text-foreground"
              href="#features"
            >
              Как работает
            </a>
            <a
              className="text-muted-foreground hover:text-foreground"
              href="#launch-kit"
            >
              Что входит
            </a>
            <a
              className="text-muted-foreground hover:text-foreground"
              href="#scenarios"
            >
              Что можно собрать
            </a>
            <a
              className="text-muted-foreground hover:text-foreground"
              href="#faq"
            >
              Вопросы
            </a>
            <a
              className="text-muted-foreground hover:text-foreground"
              href="#top"
            >
              Наверх
            </a>
          </nav>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
          <p>Адаптация для R7 · Роман Иголь</p>
          <p>React Router · React · Expo · Hono · Prisma</p>
        </div>
      </div>
    </footer>
  )
}
