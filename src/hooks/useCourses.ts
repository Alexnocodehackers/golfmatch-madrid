import { useQuery } from "@tanstack/react-query"
import { supabase } from "@/lib/supabase"

/** Campos curados de Madrid (solo lectura, activos), ordenados por nombre. */
export function useCourses() {
  return useQuery({
    queryKey: ["courses"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .eq("active", true)
        .order("name")
      if (error) throw error
      return data
    },
    staleTime: 1000 * 60 * 60, // los campos cambian rara vez
  })
}
