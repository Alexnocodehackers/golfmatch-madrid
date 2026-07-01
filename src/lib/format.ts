const dateFmt = new Intl.DateTimeFormat("es-ES", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "Europe/Madrid",
})

const timeFmt = new Intl.DateTimeFormat("es-ES", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Madrid",
})

/** "sáb 15 jul · 09:30" (hora de Madrid) a partir de un timestamptz ISO. */
export function formatTee(iso: string): string {
  const d = new Date(iso)
  return `${dateFmt.format(d)} · ${timeFmt.format(d)}`
}

const partsFmt = new Intl.DateTimeFormat("es-ES", {
  weekday: "short",
  day: "2-digit",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Madrid",
})

/** Descompone un timestamptz en piezas para el marcador editorial de fecha. */
export function teeParts(iso: string): {
  dayLabel: string // "MIÉ"
  dateNum: string // "27"
  monthLabel: string // "MAYO"
  time: string // "08:30"
} {
  const map: Record<string, string> = {}
  for (const p of partsFmt.formatToParts(new Date(iso))) map[p.type] = p.value
  const clean = (s: string) => s.replace(".", "").toUpperCase()
  return {
    dayLabel: clean(map.weekday ?? ""),
    dateNum: map.day ?? "",
    monthLabel: clean(map.month ?? ""),
    time: `${map.hour ?? ""}:${map.minute ?? ""}`,
  }
}

/** Formatea un hándicap: entero sin decimales, resto con uno. */
export function formatHandicap(h: number): string {
  return Number.isInteger(h) ? String(h) : h.toFixed(1)
}

/** ¿El hándicap del usuario encaja en el rango del partido? null si no hay hándicap. */
export function handicapFits(
  handicap: number | null | undefined,
  min: number,
  max: number,
): boolean | null {
  if (handicap == null) return null
  return handicap >= min && handicap <= max
}
