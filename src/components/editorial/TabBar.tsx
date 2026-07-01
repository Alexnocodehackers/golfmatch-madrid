import { Link, useLocation } from "react-router-dom"
import { Compass, CalendarDays, Plus, MessageCircle, User, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type Tab = { id: string; label: string; icon: LucideIcon; to: string }

const TABS: Tab[] = [
  { id: "discover", label: "Descubre", icon: Compass, to: "/" },
  { id: "mine", label: "Mis salidas", icon: CalendarDays, to: "/mis-salidas" },
  { id: "chat", label: "Chats", icon: MessageCircle, to: "/chats" },
  { id: "profile", label: "Perfil", icon: User, to: "/perfil" },
]

/** Barra inferior estilo Editorial Cream, con FAB central para crear salida. */
export function TabBar() {
  const { pathname } = useLocation()

  return (
    <nav className="sticky bottom-0 z-10 mt-auto flex items-start justify-around border-t border-line bg-cream pt-2.5 pb-8">
      {TABS.slice(0, 2).map((t) => (
        <TabItem key={t.id} tab={t} active={pathname === t.to} />
      ))}

      {/* FAB central: crear salida */}
      <Link
        to="/crear"
        aria-label="Crear salida"
        className="-mt-[22px] inline-flex size-14 items-center justify-center rounded-full bg-ink text-cream shadow-[0_8px_20px_-8px_rgba(0,0,0,0.4)] transition-transform active:scale-95"
      >
        <Plus className="size-[22px]" strokeWidth={1.6} />
      </Link>

      {TABS.slice(2).map((t) => (
        <TabItem key={t.id} tab={t} active={pathname === t.to} />
      ))}
    </nav>
  )
}

function TabItem({ tab, active }: { tab: Tab; active: boolean }) {
  const Icon = tab.icon
  return (
    <Link
      to={tab.to}
      className={cn(
        "flex flex-col items-center gap-1 pt-0.5",
        active ? "text-ink" : "text-mute",
      )}
    >
      <Icon className="size-5" strokeWidth={active ? 1.6 : 1.3} />
      <span
        className={cn(
          "font-display text-[10.5px] uppercase tracking-[0.04em]",
          active ? "font-bold" : "font-normal",
        )}
      >
        {tab.label}
      </span>
      <span
        className={cn(
          "size-1 rounded-full bg-sage-deep",
          active ? "opacity-100" : "opacity-0",
        )}
      />
    </Link>
  )
}
