import type { ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { Loader2 } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"

function FullScreenLoader() {
  return (
    <div className="flex min-h-svh items-center justify-center">
      <Loader2 className="size-6 animate-spin text-muted-foreground" />
    </div>
  )
}

/**
 * Protege rutas. Sin sesión -> /auth. Con sesión pero perfil incompleto
 * (sin handicap) -> /onboarding, salvo que requireProfile sea false.
 */
export function RequireAuth({
  children,
  requireProfile = true,
}: {
  children: ReactNode
  requireProfile?: boolean
}) {
  const { session, profileComplete, loading } = useAuth()
  const location = useLocation()

  if (loading) return <FullScreenLoader />
  if (!session) return <Navigate to="/auth" state={{ from: location }} replace />
  if (requireProfile && !profileComplete)
    return <Navigate to="/onboarding" replace />

  return <>{children}</>
}
