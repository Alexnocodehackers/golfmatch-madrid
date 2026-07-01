import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Navigate, useNavigate } from "react-router-dom"
import { Flag, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/hooks/useAuth"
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

const schema = z.object({
  email: z.string().email("Introduce un email válido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
})
type FormValues = z.infer<typeof schema>

type Mode = "login" | "signup"

export default function Auth() {
  const { session, loading } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<Mode>("login")

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  // Si ya hay sesión, fuera de aquí (el guard decidirá home u onboarding).
  useEffect(() => {
    if (!loading && session) navigate("/", { replace: true })
  }, [loading, session, navigate])

  if (!loading && session) return <Navigate to="/" replace />

  async function onSubmit(values: FormValues) {
    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword(values)
      if (error) {
        toast.error("No se pudo entrar", { description: error.message })
        return
      }
      navigate("/", { replace: true })
    } else {
      const { data, error } = await supabase.auth.signUp(values)
      if (error) {
        toast.error("No se pudo crear la cuenta", { description: error.message })
        return
      }
      // Si el proyecto exige confirmación por email, no hay sesión todavía.
      if (!data.session) {
        toast.success("Cuenta creada", {
          description: "Revisa tu email para confirmar la cuenta antes de entrar.",
        })
        setMode("login")
        return
      }
      navigate("/onboarding", { replace: true })
    }
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-sm flex-col justify-center gap-6 p-6">
      <div className="flex items-center gap-2 self-center">
        <Flag className="size-6 text-primary" />
        <span className="text-lg font-semibold tracking-tight">GolfMatch Madrid</span>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{mode === "login" ? "Entrar" : "Crear cuenta"}</CardTitle>
          <CardDescription>
            {mode === "login"
              ? "Accede con tu email para ver y crear partidos."
              : "Regístrate con tu email para empezar a jugar."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="tu@email.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                {...register("password")}
              />
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              {mode === "login" ? "Entrar" : "Crear cuenta"}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            {mode === "login" ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}{" "}
            <button
              type="button"
              className="font-medium text-primary underline-offset-4 hover:underline"
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
            >
              {mode === "login" ? "Crear una" : "Entrar"}
            </button>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
