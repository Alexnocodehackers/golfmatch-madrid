import { Routes, Route } from "react-router-dom"
import { RequireAuth } from "@/components/RequireAuth"
import Auth from "@/routes/Auth"
import Onboarding from "@/routes/Onboarding"
import Home from "@/routes/Home"
import CreateMatch from "@/routes/CreateMatch"
import Placeholder from "@/routes/Placeholder"

function App() {
  return (
    <Routes>
      {/* Pública */}
      <Route path="/auth" element={<Auth />} />

      {/* Requiere sesión, pero no perfil completo (es donde se completa) */}
      <Route
        path="/onboarding"
        element={
          <RequireAuth requireProfile={false}>
            <Onboarding />
          </RequireAuth>
        }
      />

      {/* Requieren sesión + perfil completo */}
      <Route
        path="/"
        element={
          <RequireAuth>
            <Home />
          </RequireAuth>
        }
      />
      <Route
        path="/crear"
        element={
          <RequireAuth>
            <CreateMatch />
          </RequireAuth>
        }
      />
      <Route
        path="/partido/:id"
        element={
          <RequireAuth>
            <Placeholder title="Detalle de partido" />
          </RequireAuth>
        }
      />
      <Route
        path="/partido/:id/chat"
        element={
          <RequireAuth>
            <Placeholder title="Chat del partido" />
          </RequireAuth>
        }
      />
      <Route
        path="/mis-salidas"
        element={
          <RequireAuth>
            <Placeholder title="Mis salidas" />
          </RequireAuth>
        }
      />
      <Route
        path="/chats"
        element={
          <RequireAuth>
            <Placeholder title="Chats" />
          </RequireAuth>
        }
      />
      <Route
        path="/perfil"
        element={
          <RequireAuth>
            <Placeholder title="Mi perfil / mis partidos" />
          </RequireAuth>
        }
      />

      <Route path="*" element={<Placeholder title="404 — no encontrado" />} />
    </Routes>
  )
}

export default App
