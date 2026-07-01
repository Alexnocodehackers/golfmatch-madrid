import { useState } from "react"
import { SlidersHorizontal, LogOut, Loader2, CalendarSearch, X } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { useCourses } from "@/hooks/useCourses"
import { useOpenMatches } from "@/hooks/useMatches"
import { handicapFits, formatHandicap } from "@/lib/format"
import { MatchCard } from "@/components/MatchCard"
import { Eyebrow } from "@/components/editorial/primitives"
import { TabBar } from "@/components/editorial/TabBar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const ALL = "all"

export default function Home() {
  const { profile, signOut } = useAuth()
  const { data: courses } = useCourses()
  const [courseId, setCourseId] = useState<string>(ALL)
  const [date, setDate] = useState<string>("")
  const [showFilters, setShowFilters] = useState(false)

  const { data: matches, isLoading, isError } = useOpenMatches({ courseId, date })

  const hasFilters = courseId !== ALL || date !== ""
  const clearFilters = () => {
    setCourseId(ALL)
    setDate("")
  }

  const h = profile?.handicap
  const inRange = matches?.filter((m) => handicapFits(h, m.handicap_min, m.handicap_max) === true).length ?? 0
  const caption =
    h != null
      ? `Hándicap ${formatHandicap(h)} · ${inRange} ${inRange === 1 ? "salida" : "salidas"} en tu rango`
      : "Completa tu hándicap para ver el encaje"

  return (
    <div className="min-h-svh bg-cream text-ink">
      <div className="mx-auto flex min-h-svh max-w-[460px] flex-col">
        {/* Masthead */}
        <header className="border-b border-line px-6 pt-12 pb-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-3.5">
              <Eyebrow className="text-ink-soft">GolfMatch Madrid</Eyebrow>
              <h1 className="font-display text-[48px] leading-[0.95] tracking-[-0.02em] text-ink">
                Descubre
              </h1>
              <p className="text-[13px] tracking-[0.01em] text-mute">{caption}</p>
            </div>
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                aria-label="Filtros"
                aria-pressed={showFilters}
                onClick={() => setShowFilters((v) => !v)}
                className={
                  "inline-flex size-[38px] items-center justify-center rounded-full border border-line " +
                  (showFilters ? "bg-ink text-cream" : "text-ink")
                }
              >
                <SlidersHorizontal className="size-[17px]" strokeWidth={1.4} />
              </button>
              <button
                type="button"
                aria-label="Salir"
                onClick={() => void signOut()}
                className="inline-flex size-[38px] items-center justify-center rounded-full border border-line text-ink"
              >
                <LogOut className="size-[17px]" strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </header>

        {/* Filtros (colapsables) */}
        {showFilters && (
          <div className="flex flex-wrap items-center gap-2 border-b border-line-soft px-[18px] py-3">
            <Select value={courseId} onValueChange={setCourseId}>
              <SelectTrigger className="h-9 w-[210px] rounded-[4px] border-line bg-white text-[13px]">
                <SelectValue placeholder="Todos los campos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>Todos los campos</SelectItem>
                {courses?.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-9 w-[160px] rounded-[4px] border-line bg-white text-[13px]"
            />
            {hasFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="text-mute">
                <X className="size-4" />
                Limpiar
              </Button>
            )}
          </div>
        )}

        {/* Lista */}
        <div className="flex flex-1 flex-col gap-3.5 px-[18px] py-[18px]">
          {isLoading && (
            <div className="flex justify-center py-16">
              <Loader2 className="size-6 animate-spin text-mute" />
            </div>
          )}

          {isError && (
            <p className="py-16 text-center text-[13px] text-clay">
              No se pudieron cargar las salidas. Inténtalo de nuevo.
            </p>
          )}

          {!isLoading && !isError && matches?.length === 0 && (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <CalendarSearch className="size-10 text-mute/40" strokeWidth={1.2} />
              <p className="text-[14px] text-mute">
                {hasFilters
                  ? "No hay salidas con estos filtros."
                  : "Todavía no hay salidas abiertas. ¡Crea la primera!"}
              </p>
              {hasFilters && (
                <Button variant="outline" size="sm" onClick={clearFilters}>
                  Quitar filtros
                </Button>
              )}
            </div>
          )}

          {!isLoading &&
            !isError &&
            matches?.map((m) => (
              <MatchCard key={m.id} match={m} userHandicap={profile?.handicap} />
            ))}
        </div>

        <TabBar />
      </div>
    </div>
  )
}
