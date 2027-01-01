"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  FaCamera,
  FaEnvelope,
  FaPalette,
  FaCoffee,
  FaCookieBite,
  FaCouch,
  FaMusic,
  FaPaintBrush,
  FaQuestionCircle,
  FaComment
} from "react-icons/fa"
import Header from "./header"
import EventSchedule from "./schedule"
import { Button } from "@/components/ui/button"

type Lang = "en" | "uk"

export default function Home() {
  const [openCard, setOpenCard] = useState<number | null>(null)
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

  const UKdata = [
  {
    id: 1,
    title: "Choir Room 1 Photo Studio",
    content: "Зробіть новорічні фото з друзями у святковій атмосфері",
    description:
      "Професійна фотостудія з освітленням, фонами та миттєвим друком. Заберіть із собою памʼять про перші години 2026 року.",
    icon: <FaCamera className="text-2xl" aria-hidden="true" />,
  },
  {
    id: 2,
    title: "Room 8 Gift Shop",
    content: "Подарунок для себе або анонімного друга",
    description:
      "Оберіть продуманий подарунок поки є в наявності. Усі зібрані кошти будуть передані на служіння вдовам.",
    icon: <FaEnvelope className="text-2xl" />,
  },
  {
    id: 3,
    title: "Room 4 Knowledge Challenge",
    content: "Перевір свої знання та змагайся за приз",
    description:
      "Тест із кількох категорій де учасники змагаються за звання найрозумнішого учасника STC Youth.",
    icon: <FaQuestionCircle className="text-2xl" />,
  },
  {
    id: 4,
    title: "Room 7 Craft Competitions",
    content: "Творчі завдання та змагання з призами",
    description:
      "Конкурси що перевіряють креативність логіку та роботу в команді.",
    icon: <FaPalette className="text-2xl" />,
  },
  {
    id: 5,
    title: "Room 1 Coffee Shop",
    content: "Свіжа кава та гарячі напої всю ніч",
    description:
      "Насолоджуйтеся кавою приготовленою нашими баристами у затишній атмосфері.",
    icon: <FaCoffee className="text-2xl" />,
  },
  {
    id: 6,
    title: "Choir Room Hallway Photo Booth",
    content: "Веселі фото з реквізитом та миттєвим друком",
    description:
      "Легка фотозона для швидких знімків з друзями та фото на памʼять.",
    icon: <FaCamera className="text-2xl" />,
  },
  {
    id: 7,
    title: "Room 11 Art and Painting",
    content: "Створи власний витвір мистецтва",
    description:
      "Зони для малювання та живопису з підтримкою наставників і можливістю виграти приз.",
    icon: <FaPaintBrush className="text-2xl" />,
  },
  {
    id: 8,
    title: "Middle Hall Sweets Table",
    content: "Домашні солодощі та приємний сюрприз",
    description:
      "Різноманіття десертів і фруктів приготовлених церковною спільнотою.",
    icon: <FaCookieBite className="text-2xl" />,
  },
  {
    id: 9,
    title: "Brothers Room Lounge",
    content: "Спокійний простір для відпочинку",
    description:
      "Місце щоб посидіти поспілкуватися та просто розслабитися.",
    icon: <FaCouch className="text-2xl" />,
  },
  {
    id: 10,
    title: "Rooms 2 and 3 Game Room",
    content: "Ігри та дружні змагання",
    description:
      "Простір для настільних ігор та веселого часу з друзями.",
    icon: <FaCouch className="text-2xl" />,
  },
  {
    id: 11,
    title: "Choir Room 2 Debate Room",
    content: "Дискусії та обмін думками",
    description:
      "Модеровані обговорення що заохочують мислення повагу та активну участь.",
    icon: <FaComment className="text-2xl" />,
  },
  {
    id: 12,
    title: "Small Hall Slideshow",
    content: "Спогади молодіжного року на великому екрані",
    description:
      "Слайдшоу з музикою фотографіями та найкращими моментами року.",
    icon: <FaMusic className="text-2xl" />,
  },
]


  
  const ENdata = [
  {
    id: 1,
    title: "Choir Room 1 Photo Studio",
    content: "Capture New Years moments with friends in high quality photos",
    description:
      "A full photo studio with professional lighting, custom backdrops, and instant prints. Stop by with friends and take home a memory from the first hours of 2026.",
    icon: <FaCamera className="text-2xl" aria-hidden="true" />,
  },
  {
    id: 2,
    title: "Room 8 Gift Shop",
    content: "Give a gift to yourself or bless someone anonymously",
    description:
      "Choose a thoughtful gift for yourself or an anonymous friend while supplies last. All proceeds support the Widow Ministry. Celebrate New Years with purpose.",
    icon: <FaEnvelope className="text-2xl" />,
  },
  {
    id: 3,
    title: "Room 4 Knowledge Challenge",
    content: "Test your knowledge and compete for a 100 dollar prize",
    description:
      "A multi category challenge where participants compete for the title of smartest STC Youth member.",
    icon: <FaQuestionCircle className="text-2xl" />,
  },
  {
    id: 4,
    title: "Room 7 Craft Competitions",
    content: "Create, build, and compete for prizes",
    description:
      "Hands on creative challenges that test design, teamwork, and problem solving skills.",
    icon: <FaPalette className="text-2xl" />,
  },
  {
    id: 5,
    title: "Room 1 Coffee Shop",
    content: "Warm drinks made fresh by our baristas",
    description:
      "Enjoy freshly made coffee and drinks while relaxing and socializing throughout the night.",
    icon: <FaCoffee className="text-2xl" />,
  },
  {
    id: 6,
    title: "Choir Room Hallway Photo Booth",
    content: "Fun photos with props and instant prints",
    description:
      "A casual photo booth experience with props and instant photos to take home.",
    icon: <FaCamera className="text-2xl" />,
  },
  {
    id: 7,
    title: "Room 11 Art and Painting",
    content: "Create art and share your talent",
    description:
      "Painting and drawing stations with guidance available. Share your work and compete for prizes.",
    icon: <FaPaintBrush className="text-2xl" />,
  },
  {
    id: 8,
    title: "Middle Hall Sweets Table",
    content: "Homemade desserts and a special surprise",
    description:
      "A wide selection of sweets and fruits prepared by our church community.",
    icon: <FaCookieBite className="text-2xl" />,
  },
  {
    id: 9,
    title: "Brothers Room Lounge",
    content: "Relax, talk, and unwind",
    description:
      "A calm space to sit back, hang out, and enjoy conversation.",
    icon: <FaCouch className="text-2xl" />,
  },
  {
    id: 10,
    title: "Rooms 2 and 3 Game Room",
    content: "Games, competition, and fun with friends",
    description:
      "A dedicated space for group games and friendly competition.",
    icon: <FaCouch className="text-2xl" />,
  },
  {
    id: 11,
    title: "Choir Room 2 Debate Room",
    content: "Discuss, challenge ideas, and think deeply",
    description:
      "Guided discussions and debate topics designed to encourage thoughtful conversation and respectful dialogue.",
    icon: <FaComment className="text-2xl" />,
  },
  {
    id: 12,
    title: "Small Hall Slideshow",
    content: "Relive this years youth memories",
    description:
      "A highlight slideshow of the year with music, photos, and special moments on the big screen.",
    icon: <FaMusic className="text-2xl" />,
  },
]


  const list = lang === "uk" ? UKdata : ENdata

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
          {list.map((item) => {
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
                      <span className="shrink-0 text-primary" aria-hidden="true">{item.icon}</span>
                      <span className="flex-1">{item.title}</span>
                      <span className="text-primary" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                    </button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                  <p>{item.content}</p>
                  <p id={`activity-${item.id}`} hidden={!isOpen} className="mt-3 border-t border-border pt-3 text-card-foreground">
                    {item.description}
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
