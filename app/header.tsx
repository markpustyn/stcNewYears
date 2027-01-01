import type { ReactNode } from "react"

type HeaderProps = {
  lang: "en" | "uk"
  children: ReactNode
}

export default function Header({ lang, children }: HeaderProps) {
  const isUkrainian = lang === "uk"

  return (
    <header className="mx-auto max-w-6xl px-5">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-border py-5">
        <p className="font-serif text-xl font-bold">Slavic Trinity Church</p>
        <nav aria-label={isUkrainian ? "Навігація" : "Main navigation"} className="flex gap-6 text-sm">
          <a className="hover:text-primary hover:underline" href="#program">{isUkrainian ? "Розклад" : "Schedule"}</a>
          <a className="hover:text-primary hover:underline" href="#activities">{isUkrainian ? "Активності" : "Activities"}</a>
        </nav>
        {children}
      </div>
    </header>
  )
}
