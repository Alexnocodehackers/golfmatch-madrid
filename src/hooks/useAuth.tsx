import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react"
import type { Session, User } from "@supabase/supabase-js"
import { supabase } from "@/lib/supabase"
import type { Tables } from "@/lib/database.types"

type Profile = Tables<"profiles">

type AuthState = {
  session: Session | null
  user: User | null
  profile: Profile | null
  /** true mientras no sabemos aún la sesión o el perfil del usuario logueado. */
  loading: boolean
  /** El perfil está completo cuando tiene handicap (imprescindible para operar). */
  profileComplete: boolean
  refreshProfile: () => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthState | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [sessionLoading, setSessionLoading] = useState(true)
  // Empezamos en true: si hay sesión, aún no hemos cargado su perfil.
  const [profileLoading, setProfileLoading] = useState(true)

  // Sesión: carga inicial + escucha de cambios. No llamamos a otras funciones de
  // Supabase dentro del callback (recomendación oficial): solo guardamos la sesión.
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setSessionLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  // Perfil: se (re)carga cuando cambia el usuario de la sesión.
  const userId = session?.user?.id
  useEffect(() => {
    if (!userId) {
      setProfile(null)
      setProfileLoading(false)
      return
    }
    let active = true
    setProfileLoading(true)
    supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return
        setProfile(data ?? null)
        setProfileLoading(false)
      })
    return () => {
      active = false
    }
  }, [userId])

  const refreshProfile = useCallback(async () => {
    if (!userId) return
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .maybeSingle()
    setProfile(data ?? null)
  }, [userId])

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
    setProfile(null)
  }, [])

  const value: AuthState = {
    session,
    user: session?.user ?? null,
    profile,
    // Cargando si no sabemos la sesión, o si hay usuario y aún no cargó su perfil.
    loading: sessionLoading || (!!userId && profileLoading),
    profileComplete: profile?.handicap != null,
    refreshProfile,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>")
  return ctx
}
