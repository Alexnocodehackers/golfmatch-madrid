import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { supabase } from "@/lib/supabase"
import type { Enums } from "@/lib/database.types"

export type OpenMatch = {
  id: string
  course_id: string
  tee_datetime: string
  total_slots: number
  handicap_min: number
  handicap_max: number
  notes: string | null
  status: Enums<"match_status">
  course: { id: string; name: string; zone: string | null; holes: number } | null
  players_count: number
}

export type MatchFilters = {
  courseId?: string // undefined | "all" = sin filtro de campo
  date?: string // "YYYY-MM-DD" (día local) | vacío = sin filtro de fecha
}

/**
 * Partidos abiertos y futuros, ordenados por fecha más próxima.
 * Filtrables por campo y por día. Incluye nombre de campo y nº de apuntados.
 */
export function useOpenMatches(filters: MatchFilters = {}) {
  const { courseId, date } = filters
  return useQuery({
    queryKey: ["matches", "open", { courseId: courseId ?? "all", date: date ?? "" }],
    queryFn: async (): Promise<OpenMatch[]> => {
      let query = supabase
        .from("matches")
        .select(
          "id, course_id, tee_datetime, total_slots, handicap_min, handicap_max, notes, status, course:courses(id, name, zone, holes), players:match_players(count)",
        )
        .eq("status", "open")
        .gte("tee_datetime", new Date().toISOString())
        .order("tee_datetime", { ascending: true })

      if (courseId && courseId !== "all") {
        query = query.eq("course_id", courseId)
      }
      if (date) {
        const start = new Date(`${date}T00:00:00`)
        const end = new Date(start)
        end.setDate(end.getDate() + 1)
        query = query
          .gte("tee_datetime", start.toISOString())
          .lt("tee_datetime", end.toISOString())
      }

      const { data, error } = await query
      if (error) throw error

      return (data ?? []).map((m) => ({
        ...m,
        course: Array.isArray(m.course) ? (m.course[0] ?? null) : m.course,
        players_count: m.players?.[0]?.count ?? 0,
      })) as OpenMatch[]
    },
  })
}

export type CreateMatchInput = {
  course_id: string
  tee_datetime: string // ISO (UTC)
  total_slots: number
  handicap_min: number
  handicap_max: number
  notes?: string | null
}

/**
 * Crea un partido. El creador (creator_id) debe ser el usuario autenticado
 * (lo impone la RLS de matches). El trigger add_creator_as_player lo apunta
 * automáticamente como primer jugador.
 */
export function useCreateMatch() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: CreateMatchInput) => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("Sesión no válida")

      const { data, error } = await supabase
        .from("matches")
        .insert({ ...input, creator_id: user.id })
        .select("id")
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["matches"] })
    },
  })
}
