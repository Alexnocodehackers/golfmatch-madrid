import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function Placeholder({ title }: { title: string }) {
  return (
    <div className="mx-auto flex min-h-svh max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-muted-foreground">Pantalla pendiente de construir.</p>
      <Button asChild variant="outline">
        <Link to="/">← Volver a la home</Link>
      </Button>
    </div>
  )
}
