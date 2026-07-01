import { Link } from "react-router-dom"
import { MapPin, Flag, ArrowRight, Users, Check } from "lucide-react"
import type { OpenMatch } from "@/hooks/useMatches"
import { teeParts, formatHandicap, handicapFits } from "@/lib/format"
import { Chip } from "@/components/editorial/primitives"

/** Tarjeta de salida — dirección A · Editorial Cream. */
export function MatchCard({
  match,
  userHandicap,
}: {
  match: OpenMatch
  userHandicap: number | null | undefined
}) {
  const { dayLabel, dateNum, monthLabel, time } = teeParts(match.tee_datetime)
  const taken = match.players_count
  const freeSlots = match.total_slots - taken
  const fits = handicapFits(userHandicap, match.handicap_min, match.handicap_max)

  return (
    <Link
      to={`/partido/${match.id}`}
      className="flex flex-col gap-3.5 rounded-[4px] border border-line bg-white p-[18px] transition-colors hover:border-sage-deep/50"
    >
      {/* Fecha (marcador) + cabecera */}
      <div className="flex gap-4">
        <div className="flex w-16 shrink-0 flex-col items-start gap-0.5">
          <span className="font-display text-[11px] uppercase tracking-[0.16em] text-mute">
            {dayLabel}
          </span>
          <span className="font-display text-[56px] leading-[0.86] tracking-[-0.04em] text-ink">
            {dateNum}
          </span>
          <span className="mt-0.5 font-display text-[10.5px] uppercase tracking-[0.16em] text-mute">
            {monthLabel}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-baseline justify-between">
            <span className="font-display text-[22px] leading-none tracking-[-0.01em] text-ink">
              {time}
            </span>
            <span className="font-display text-[11px] uppercase tracking-[0.16em] text-ink-soft">
              {taken}/{match.total_slots}
            </span>
          </div>
          <h3 className="text-balance font-display text-[17px] leading-[1.15] tracking-[-0.01em] text-ink">
            {match.course?.name ?? "Campo"}
          </h3>
          {match.course?.zone && (
            <div className="flex items-center gap-1.5 text-[12px] text-mute">
              <MapPin className="size-[11px] shrink-0" strokeWidth={1.4} />
              <span className="truncate">{match.course.zone}</span>
            </div>
          )}
        </div>
      </div>

      {/* Chips */}
      <div className="flex flex-wrap gap-1.5">
        {match.course?.holes != null && (
          <Chip icon={Flag}>{match.course.holes} hoyos</Chip>
        )}
        <Chip icon={fits === true ? Check : undefined} sage={fits === true}>
          Hcp {formatHandicap(match.handicap_min)}–{formatHandicap(match.handicap_max)}
        </Chip>
      </div>

      {/* Nota del anfitrión */}
      {match.notes && (
        <p className="border-l border-line pl-3 font-display text-[14px] italic leading-[1.4] text-ink-soft">
          “{match.notes}”
        </p>
      )}

      <hr className="h-px border-0 bg-line-soft" />

      {/* Jugadores + CTA */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {Array.from({ length: match.total_slots }).map((_, i) => {
            const isTaken = i < taken
            return (
              <span
                key={i}
                className="rounded-full"
                style={{ marginLeft: i === 0 ? 0 : -6, border: "2px solid #FFFFFF" }}
              >
                {isTaken ? (
                  <span className="flex size-[26px] items-center justify-center rounded-full bg-sage-light text-forest">
                    <Users className="size-3" strokeWidth={1.6} />
                  </span>
                ) : (
                  <span className="flex size-[26px] items-center justify-center rounded-full border border-dashed border-line text-mute">
                    <Users className="size-3 opacity-40" strokeWidth={1.4} />
                  </span>
                )}
              </span>
            )
          })}
          <span className="ml-2 text-[11px] tracking-[0.04em] text-mute">
            {freeSlots === 0 ? "Completa" : `${freeSlots} plaza${freeSlots === 1 ? "" : "s"}`}
          </span>
        </div>

        <span
          className={
            "inline-flex items-center gap-1.5 font-display text-[13px] uppercase tracking-[0.1em] " +
            (fits === false ? "text-mute" : "text-ink")
          }
        >
          {fits === false ? "Ver salida" : "Únete"}
          <ArrowRight className="size-[13px]" strokeWidth={1.5} />
        </span>
      </div>
    </Link>
  )
}
