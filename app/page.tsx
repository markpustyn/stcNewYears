"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  FaArchive,
  FaCamera,
  FaClipboardCheck,
  FaCoffee,
  FaCut,
  FaFlask,
  FaGift,
  FaMoon,
  FaPuzzlePiece,
} from "react-icons/fa"
import Header from "./header"
import EventSchedule from "./schedule"
import { Button } from "@/components/ui/button"

type Lang = "en" | "uk"

const rooms = [
  {
    id: "photo-studio",
    icon: FaCamera,
    en: {
      title: "Choir Room 1 · Photo Studio",
      content: "Make memories with friends in front of a beautiful backdrop.",
      description: "Stop by with your friends and let our skilled photographers capture a photo you’ll want to keep.",
    },
    uk: {
      title: "Хорова кімната 1 · Фотостудія",
      content: "Зробіть пам’ятні фото з друзями на гарному тлі.",
      description: "Завітайте з друзями, а наші досвідчені фотографи зроблять для вас фото, яке захочеться зберегти.",
    },
  },
  {
    id: "leather",
    icon: FaCut,
    en: {
      title: "Class 8 · Leather Room",
      content: "Slow down and make something with your hands.",
      description: "Take a break and work with leather to create a small keepsake you can take home.",
    },
    uk: {
      title: "Клас 8 · Вироби зі шкіри",
      content: "Перепочиньте й зробіть щось власноруч.",
      description: "Спробуйте попрацювати зі шкірою та створіть невеличкий сувенір, який зможете забрати додому.",
    },
  },
  {
    id: "time-capsule",
    icon: FaArchive,
    en: {
      title: "Class 7 · Time Capsule & Museum",
      content: "Revisit the history of our church youth group.",
      description: "Look back on past years and reminisce about your first days with our youth group. Leave a note in the time capsule so we can open it together next year, revisit our memories, and see how far we’ve come.",
    },
    uk: {
      title: "Клас 7 · Капсула часу та музей",
      content: "Згадайте минулі роки нашої церковної молоді.",
      description: "Пригадайте свої перші дні в молодіжній групі та залиште записку в капсулі часу. Наступного року ми відкриємо її разом, повернемося до цих спогадів і побачимо, як багато змінилося.",
    },
  },
  {
    id: "gift-shop",
    icon: FaGift,
    en: {
      title: "Class 10 · Gift Shop & Mail Room",
      content: "Brighten someone’s night with a gift or a card.",
      description: "Pick out a small, heartfelt gift and tuck in a short note, or write someone a card with a few warm words.",
    },
    uk: {
      title: "Клас 10 · Крамниця подарунків і пошта",
      content: "Потіште когось подарунком або листівкою.",
      description: "Оберіть невеликий подарунок від душі й додайте коротку записку або напишіть комусь кілька теплих слів у листівці.",
    },
  },
  {
    id: "test",
    icon: FaClipboardCheck,
    en: {
      title: "Class 4 · Test Room",
      content: "Stop by this year to see if you got smarter.",
      description: "Try the new quiz and see which questions you can answer this time around.",
    },
    uk: {
      title: "Клас 4 · Кімната тестування",
      content: "Завітайте цього року й перевірте, чи стали ви розумнішими.",
      description: "Спробуйте пройти новий тест і подивіться, на які запитання зможете відповісти цього разу.",
    },
  },
  {
    id: "slime",
    icon: FaFlask,
    en: {
      title: "Class 3 · Slime Room",
      content: "Mix, stretch, and make your own slime.",
      description: "Pick a color, try out different textures, and take home your favorite batch.",
    },
    uk: {
      title: "Клас 3 · Кімната слаймів",
      content: "Змішуйте, розтягуйте й зробіть власний слайм.",
      description: "Оберіть колір, поекспериментуйте з текстурою та заберіть улюблений слайм додому.",
    },
  },
  {
    id: "lounge",
    icon: FaPuzzlePiece,
    en: {
      title: "Class 1 · Lounge Room",
      content: "Relax with friends over a puzzle.",
      description: "Settle in with friends and see how much of the puzzle you can put together. Before you leave, add one of your plans for 2027 to the vision board.",
    },
    uk: {
      title: "Клас 1 · Кімната відпочинку",
      content: "Відпочиньте з друзями за пазлом.",
      description: "Влаштуйтеся зручніше й спробуйте разом зібрати пазл. Перед виходом додайте один зі своїх планів на 2027 рік на дошку мрій.",
    },
  },
  {
    id: "small-hall",
    icon: FaCoffee,
    en: {
      title: "Small Hall · Coffee, Treats & Photo Booth",
      content: "Stop by for freshly brewed coffee, tasty treats, and a chocolate fountain.",
      description: "Bring your friends to the photo booth and take home a few more memories from the night.",
    },
    uk: {
      title: "Малий зал · Кава, смаколики та фотобудка",
      content: "Завітайте на свіжозварену каву, смачні частування та шоколадний фонтан.",
      description: "Заходьте з друзями до фотобудки й заберіть із собою ще кілька фото на згадку про цю ніч.",
    },
  },
  {
    id: "brothers",
    icon: FaMoon,
    en: {
      title: "Brothers Room · Dark Chill",
      content: "Take a quiet break in a dimly lit room.",
      description: "Settle in, unwind with friends, and enjoy a slower pace before heading back to the festivities.",
    },
    uk: {
      title: "Кімната братів · Відпочинок у напівтемряві",
      content: "Зробіть тиху паузу в кімнаті з приглушеним світлом.",
      description: "Влаштуйтеся зручніше, відпочиньте з друзями й наберіться сил перед тим, як повернутися до святкування.",
    },
  },
]

export default function Home() {
  const [openCard, setOpenCard] = useState<string | null>(null)
  const year = new Date().getFullYear()

  const [lang, setLang] = useState<Lang>("en")
  useEffect(() => {
    const saved =
      (typeof window !== "undefined" &&
        (localStorage.getItem("lang") as Lang | null)) ||
      null
    if (saved === "en" || saved === "uk") setLang(saved)
  }, [])
  useEffect(() => {
    if (typeof window === "undefined") return
    localStorage.setItem("lang", lang)
  }, [lang])

  return (
    <main className="event-page" lang={lang}>
      <div className="woven-trim" aria-hidden="true" />
      <Header lang={lang}>
        <Button
          onClick={() => setLang(lang === "en" ? "uk" : "en")}
          className="rounded-none font-serif text-base"
          lang={lang === "en" ? "uk" : "en"}
        >
          {lang === "en" ? "Українська" : "English"}
        </Button>
      </Header>

      <div className="woven-trim" aria-hidden="true" />
      <section id="program" className="program-panel scroll-mt-4 px-5 py-12 sm:py-16" aria-labelledby="program-title">
        <div className="mx-auto max-w-3xl">
          <h1 id="program-title" className="mb-6 text-center font-serif text-4xl font-bold">
            {lang === "uk" ? "Розклад" : "Schedule"}
          </h1>
          <EventSchedule lang={lang} />
        </div>
      </section>
      <div className="woven-trim" aria-hidden="true" />

      <section id="activities" className="mx-auto max-w-6xl scroll-mt-4 px-5 py-12 sm:py-16" aria-labelledby="activities-title">
        <h2 id="activities-title" className="mb-8 text-center font-serif text-4xl font-bold">
          {lang === "uk" ? "Активності" : "Activities"}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((item) => {
            const { title, content, description } = item[lang]
            const Icon = item.icon
            const isOpen = openCard === item.id

            return (
              <Card key={item.id} className="rounded-none border-border shadow-none hover:border-primary">
                <CardHeader className="p-0">
                  <CardTitle>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`activity-${item.id}`}
                      onClick={() => setOpenCard(isOpen ? null : item.id)}
                      className="flex w-full items-center gap-3 px-5 pb-3 pt-5 text-left font-serif text-lg focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                    >
                      <span className="shrink-0 text-primary" aria-hidden="true"><Icon className="text-2xl" /></span>
                      <span className="flex-1">{title}</span>
                      <span className="text-primary" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                    </button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                  <p>{content}</p>
                  <p id={`activity-${item.id}`} hidden={!isOpen} className="mt-3 border-t border-border pt-3 text-card-foreground">
                    {description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <footer className="border-t border-border px-5 py-6 text-center text-xs text-muted-foreground">
        © {year} Slavic Trinity Church, Sacramento, CA. All Rights Reserved.
      </footer>
    </main>
  )
}
