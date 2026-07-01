import { useEffect } from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Navigate, useNavigate } from "react-router-dom"
import { Flag, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/hooks/useAuth"
import { useCourses } from "@/hooks/useCourses"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const NO_COURSE = "none"

const schema = z.object({
  full_name: z.string().trim().min(2, "Dinos tu nombre"),
  handicap: z
    .number({ message: "Introduce tu hándicap" })
    .min(-10, "Hándicap fuera de rango")
    .max(54, "El hándicap máximo es 54"),
  home_course_id: z.string(),
  avatar_url: z.string().url("URL no válida").or(z.literal("")).optional(),
})
type FormValues = z.infer<typeof schema>

export default function Onboarding() {
  const { user, profile, profileComplete, refreshProfile } = useAuth()
  const navigate = useNavigate()
  const { data: courses, isLoading: loadingCourses } = useCourses()

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      full_name: "",
      home_course_id: NO_COURSE,
      avatar_url: "",
    },
  })

  // Precarga datos si el perfil ya tenía algo (p. ej. nombre de metadata).
  useEffect(() => {
    if (profile) {
      reset({
        full_name: profile.full_name ?? "",
        handicap: profile.handicap ?? undefined,
        home_course_id: profile.home_course_id ?? NO_COURSE,
        avatar_url: profile.avatar_url ?? "",
      })
    }
  }, [profile, reset])

  async function onSubmit(values: FormValues) {
    if (!user) return
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: values.full_name.trim(),
        handicap: values.handicap,
        home_course_id:
          values.home_course_id === NO_COURSE ? null : values.home_course_id,
        avatar_url: values.avatar_url ? values.avatar_url : null,
      })
      .eq("id", user.id)

    if (error) {
      toast.error("No se pudo guardar el perfil", { description: error.message })
      return
    }
    await refreshProfile()
    toast.success("Perfil listo. ¡A jugar!")
    navigate("/", { replace: true })
  }

  // Si el perfil ya está completo, no hay nada que hacer aquí.
  if (profileComplete) return <Navigate to="/" replace />

  return (
    <div className="mx-auto flex min-h-svh max-w-md flex-col justify-center gap-6 p-6">
      <div className="flex items-center gap-2 self-center">
        <Flag className="size-6 text-primary" />
        <span className="text-lg font-semibold tracking-tight">GolfMatch Madrid</span>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Completa tu perfil</CardTitle>
          <CardDescription>
            Tu hándicap es imprescindible: es lo que te empareja con partidos de tu nivel.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="full_name">Nombre</Label>
              <Input id="full_name" placeholder="Nombre y apellido" {...register("full_name")} />
              {errors.full_name && (
                <p className="text-sm text-destructive">{errors.full_name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="handicap">Hándicap (WHS)</Label>
              <Input
                id="handicap"
                type="number"
                step="0.1"
                inputMode="decimal"
                placeholder="Ej. 15.4"
                {...register("handicap", { valueAsNumber: true })}
              />
              {errors.handicap && (
                <p className="text-sm text-destructive">{errors.handicap.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="home_course">Campo habitual (opcional)</Label>
              <Controller
                control={control}
                name="home_course_id"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="home_course" className="w-full">
                      <SelectValue
                        placeholder={loadingCourses ? "Cargando campos…" : "Elige un campo"}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={NO_COURSE}>Sin preferencia</SelectItem>
                      {courses?.map((c) => (
                        <SelectItem key={c.id} value={c.id}>
                          {c.name}
                          {c.zone ? ` · ${c.zone}` : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="avatar_url">Foto (URL, opcional)</Label>
              <Input
                id="avatar_url"
                type="url"
                placeholder="https://…"
                {...register("avatar_url")}
              />
              {errors.avatar_url && (
                <p className="text-sm text-destructive">{errors.avatar_url.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              Guardar y empezar
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
