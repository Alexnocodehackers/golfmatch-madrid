import { useState } from "react"
import { Link } from "react-router-dom"
import { Flag, LogOut, Plus, User, Loader2, CalendarSearch, X } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { useCourses } from "@/hooks/useCourses"
import { useOpenMatches } from "@/hooks/useMatches"
import { MatchCard } from "@/components/MatchCard"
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

  const { data: matches, isLoading, isError } = useOpenMatches({ courseId, date })

  const hasFilters = courseId !== ALL || date !== ""
  const clearFilters = () => {
    setCourseId(ALL)
    setDate("")
  }

  return (
    <div className="mx-auto max-w-2xl p-6">
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flag className="size-6 text-primary" />
          <span className="text-lg font-semibold tracking-tight">GolfMatch Madrid</span>
        </div>
        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" size="sm">
            <Link to="/perfil">
              <User className="size-4" />
              <span className="hidden sm:inline">Perfil</span>
            </Link>
          </Button>
          <Button variant="ghost" size="sm" onClick={() => void signOut()}>
            <LogOut className="size-4" />
            <span className="hidden sm:inline">Salir</span>
          </Button>
        </div>
      </header>

      <div className="mb-6 flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Partidos abiertos</h1>
          <p className="text-sm text-muted-foreground">
            Tu hándicap:{" "}
            <span className="font-medium text-foreground">{profile?.handicap ?? "—"}</span>
          </p>
        </div>
        <Button asChild>
          <Link to="/crear">
            <Plus className="size-4" />
            Crear
          </Link>
        </Button>
      </div>

      {/* Filtros */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Select value={courseId} onValueChange={setCourseId}>
          <SelectTrigger className="w-[220px]">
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
          className="w-[170px]"
        />
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="size-4" />
            Limpiar
          </Button>
        )}
      </div>

      {/* Lista */}
      {isLoading && (
        <div className="flex justify-center py-16">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {isError && (
        <p className="py-16 text-center text-sm text-destructive">
          No se pudieron cargar los partidos. Inténtalo de nuevo.
        </p>
      )}

      {!isLoading && !isError && matches?.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <CalendarSearch className="size-10 text-muted-foreground/40" />
          <p className="text-muted-foreground">
            {hasFilters
              ? "No hay partidos con estos filtros."
              : "Todavía no hay partidos abiertos. ¡Crea el primero!"}
          </p>
          {hasFilters ? (
            <Button variant="outline" size="sm" onClick={clearFilters}>
              Quitar filtros
            </Button>
          ) : (
            <Button asChild>
              <Link to="/crear">
                <Plus className="size-4" />
                Crear partido
              </Link>
            </Button>
          )}
        </div>
      )}

      {!isLoading && !isError && matches && matches.length > 0 && (
        <div className="space-y-3">
          {matches.map((m) => (
            <MatchCard key={m.id} match={m} userHandicap={profile?.handicap} />
          ))}
        </div>
      )}
    </div>
  )
}
