"use client";

const schedule = [
  { day: "Lundi", jsDay: 1, slots: null },
  { day: "Mardi", jsDay: 2, slots: ["10h30 – 19h30"] },
  { day: "Mercredi", jsDay: 3, slots: ["10h30 – 19h30"] },
  { day: "Jeudi", jsDay: 4, slots: ["10h30 – 19h30"] },
  { day: "Vendredi", jsDay: 5, slots: ["10h30 – 12h00", "16h00 – 19h30"] },
  { day: "Samedi", jsDay: 6, slots: ["10h30 – 19h30"] },
  { day: "Dimanche", jsDay: 0, slots: ["10h30 – 19h30"] },
];

export default function HoraireTable() {
  const today = new Date().getDay();

  return (
    <div className="overflow-hidden rounded-sm border border-blanc/10">
      <table className="w-full text-sm" aria-label="Horaires d'ouverture">
        <caption className="sr-only">Horaires d'ouverture — Barber and Custom</caption>
        <tbody>
          {schedule.map(({ day, jsDay, slots }) => {
            const isToday = jsDay === today;
            const isClosed = slots === null;

            return (
              <tr
                key={day}
                className={`border-b border-blanc/10 last:border-0 ${
                  isToday
                    ? "bg-or/10 border-l-2 border-l-or"
                    : "border-l-2 border-l-transparent"
                }`}
              >
                <td
                  className={`py-3 px-4 font-title text-sm uppercase tracking-wide ${
                    isToday
                      ? "text-or font-semibold"
                      : isClosed
                      ? "text-blanc/40"
                      : "text-blanc/80"
                  }`}
                >
                  {day}
                  {isToday && (
                    <span className="ml-2 text-xs font-body normal-case tracking-normal bg-or/20 text-or px-1.5 py-0.5 rounded-sm">
                      Aujourd&apos;hui
                    </span>
                  )}
                </td>
                <td
                  className={`py-3 px-4 text-right font-body ${
                    isClosed ? "text-blanc/40 italic" : isToday ? "text-blanc" : "text-blanc/70"
                  }`}
                >
                  {isClosed ? (
                    "Fermé"
                  ) : slots.length === 1 ? (
                    slots[0]
                  ) : (
                    <span className="flex flex-col items-end gap-0.5">
                      {slots.map((slot) => (
                        <span key={slot}>{slot}</span>
                      ))}
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
