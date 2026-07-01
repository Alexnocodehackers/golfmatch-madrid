import { Link } from "react-router-dom"
import { MapPin, CalendarDays, Users, Check, X } from "lucide-react"
import type { OpenMatch } from "@/hooks/useMatches"
import { formatTee, formatHandicap, handicapFits } from "@/lib/format"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function MatchCard({
  match,
  userHandicap,
}: {
  match: OpenMatch
  userHandicap: number | null | undefined
}) {
  const freeSlots = match.total_slots - match.players_count
  const fits = handicapFits(userHandicap, match.handicap_min, match.handicap_max)

  return (
    <Link to={`/partido/${match.id}`} className="block">
      <Card className="transition-colors hover:border-primary/40">
        <CardHeader className="flex-row items-start justify-between gap-3 space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <MapPin className="size-4 shrink-0 text-primary" />
            <span>
              {match.course?.name ?? "Campo"}
              {match.course?.zone && (
                <span className="block text-xs font-normal text-muted-foreground">
                  {match.course.zone}
                </span>
              )}
            </span>
          </CardTitle>
          {fits === true && (
            <Badge className="shrink-0 gap-1">
              <Check className="size-3" /> Encaja
            </Badge>
          )}
          {fits === false && (
            <Badge variant="outline" className="shrink-0 gap-1 text-muted-foreground">
              <X className="size-3" /> Fuera de rango
            </Badge>
          )}
        </CardHeader>
        <CardContent className="space-y-1.5 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CalendarDays className="size-4" /> {formatTee(match.tee_datetime)}
          </div>
          <div className="flex items-center gap-2">
            <Users className="size-4" />
            {freeSlots > 0 ? (
              <span>
                {freeSlots} {freeSlots === 1 ? "plaza libre" : "plazas libres"} de{" "}
                {match.total_slots}
              </span>
            ) : (
              <span>Sin plazas</span>
            )}
            <span className="text-muted-foreground/60">·</span>
            <span>
              hcp {formatHandicap(match.handicap_min)}–{formatHandicap(match.handicap_max)}
            </span>
          </div>
          {match.notes && <p className="line-clamp-2 pt-1 text-xs">{match.notes}</p>}
        </CardContent>
      </Card>
    </Link>
  )
}
