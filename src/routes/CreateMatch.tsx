import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { useAuth } from "@/hooks/useAuth"
import { useCourses } from "@/hooks/useCourses"
import { useCreateMatch } from "@/hooks/useMatches"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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

const schema = z
  .object({
    course_id: z.string().min(1, "Elige un campo"),
    tee_datetime: z
      .string()
      .min(1, "Indica día y hora")
      .refine((v) => new Date(v).getTime() > Date.now(), "Debe ser una fecha futura"),
    total_slots: z
      .number({ message: "Indica las plazas" })
      .int("Número entero")
      .min(2, "Mínimo 2 plazas")
      .max(8, "Máximo 8 plazas"),
    handicap_min: z
      .number({ message: "Indica el mínimo" })
      .min(-10, "Fuera de rango")
      .max(54, "Fuera de rango"),
    handicap_max: z
      .number({ message: "Indica el máximo" })
      .min(-10, "Fuera de rango")
      .max(54, "Fuera de rango"),
    notes: z.string().max(500, "Máximo 500 caracteres").optional(),
  })
  .refine((d) => d.handicap_min <= d.handicap_max, {
    path: ["handicap_max"],
    message: "El máximo debe ser ≥ que el mínimo",
  })

type FormValues = z.infer<typeof schema>

// Rango de handicap por defecto alrededor del nivel del creador (clamp a [-10, 54]).
function defaultRange(handicap: number | null | undefined) {
  if (handicap == null) return { min: 0, max: 36 }
  const clamp = (n: number) => Math.max(-10, Math.min(54, n))
  return { min: clamp(Math.floor(handicap - 5)), max: clamp(Math.ceil(handicap + 5)) }
}

export default function CreateMatch() {
  const { profile } = useAuth()
  const navigate = useNavigate()
  const { data: courses, isLoading: loadingCourses } = useCourses()
  const createMatch = useCreateMatch()

  const range = defaultRange(profile?.handicap)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      course_id: "",
      tee_datetime: "",
      total_slots: 4,
      handicap_min: range.min,
      handicap_max: range.max,
      notes: "",
    },
  })

  async function onSubmit(values: FormValues) {
    try {
      const match = await createMatch.mutateAsync({
        course_id: values.course_id,
        // datetime-local es hora local; toISOString la pasa a UTC (timestamptz).
        tee_datetime: new Date(values.tee_datetime).toISOString(),
        total_slots: values.total_slots,
        handicap_min: values.handicap_min,
        handicap_max: values.handicap_max,
        notes: values.notes?.trim() ? values.notes.trim() : null,
      })
      toast.success("Partido creado", { description: "Ya estás apuntado como primer jugador." })
      navigate(`/partido/${match.id}`, { replace: true })
    } catch (err) {
      toast.error("No se pudo crear el partido", {
        description: err instanceof Error ? err.message : "Inténtalo de nuevo.",
      })
    }
  }

  return (
    <div className="mx-auto max-w-lg p-6">
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link to="/">
          <ArrowLeft className="size-4" />
          Volver
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Crear partido</CardTitle>
          <CardDescription>
            Publica un partido abierto. Se creará su chat y quedarás apuntado como primer jugador.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="course">Campo</Label>
              <Controller
                control={control}
                name="course_id"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="course" className="w-full">
                      <SelectValue
                        placeholder={loadingCourses ? "Cargando campos…" : "Elige un campo"}
                      />
                    </SelectTrigger>
                    <SelectContent>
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
              {errors.course_id && (
                <p className="text-sm text-destructive">{errors.course_id.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="tee_datetime">Día y hora</Label>
              <Input id="tee_datetime" type="datetime-local" {...register("tee_datetime")} />
              {errors.tee_datetime && (
                <p className="text-sm text-destructive">{errors.tee_datetime.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="total_slots">Plazas totales</Label>
              <Input
                id="total_slots"
                type="number"
                min={2}
                max={8}
                {...register("total_slots", { valueAsNumber: true })}
              />
              {errors.total_slots && (
                <p className="text-sm text-destructive">{errors.total_slots.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="handicap_min">Hándicap mínimo</Label>
                <Input
                  id="handicap_min"
                  type="number"
                  step="0.1"
                  inputMode="decimal"
                  {...register("handicap_min", { valueAsNumber: true })}
                />
                {errors.handicap_min && (
                  <p className="text-sm text-destructive">{errors.handicap_min.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="handicap_max">Hándicap máximo</Label>
                <Input
                  id="handicap_max"
                  type="number"
                  step="0.1"
                  inputMode="decimal"
                  {...register("handicap_max", { valueAsNumber: true })}
                />
                {errors.handicap_max && (
                  <p className="text-sm text-destructive">{errors.handicap_max.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Nota (opcional)</Label>
              <Textarea
                id="notes"
                rows={3}
                placeholder="Ej. Salimos del hoyo 1, buscamos gente para completar."
                {...register("notes")}
              />
              {errors.notes && (
                <p className="text-sm text-destructive">{errors.notes.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              Publicar partido
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
