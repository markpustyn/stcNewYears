const events = [
  {
    time: "12:15 AM to 12:45 AM",
    description: { en: "Gathering", uk: "Збір" },
  },
  {
    time: "12:45 AM to 2:15 AM",
    description: { en: "Eating and lottery", uk: "Їжа та лотерея" },
  },
  {
    time: "2:30 AM to 3:30 AM",
    description: { en: "Big Hall", uk: "Великий зал" },
    activities: {
      en: ["Picture", "Topic", "Video recap"],
      uk: ["Фото", "Тема", "Відеоогляд"],
    },
  },
  {
    time: "3:30 AM to 5:00 AM",
    description: { en: "Free time", uk: "Вільний час" },
  },
  {
    time: "5:00 AM to 6:30 AM",
    description: { en: "Small Hall", uk: "Малий зал" },
    activities: {
      en: ["Playing lottery", "Test winner", "Clean up"],
      uk: ["Лотерея", "Переможець тесту", "Прибирання"],
    },
  },
]

export default function EventSchedule({ lang = "en" }: { lang?: "en" | "uk" }) {
  return (
    <ul className="divide-y divide-[#fff1dc]/25 border-y border-[#fff1dc]/25">
      {events.map((event) => (
        <li key={event.time} className="grid gap-1 py-4 sm:grid-cols-[minmax(13rem,1fr)_2fr] sm:gap-6">
          <span className="pt-1 text-sm font-semibold tabular-nums text-[#f0c7b3]">
            {event.time}
          </span>
          <div>
            <p className="font-serif text-xl font-bold">{event.description[lang]}</p>
            {event.activities && (
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-[#f7dfcc]">
                {event.activities[lang].map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
