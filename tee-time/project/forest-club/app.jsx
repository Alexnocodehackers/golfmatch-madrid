// Forest Club — Router + Tweaks panel + Root.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "density": "spacious",
  "accent": "sage",
  "photos": true,
  "showTabBar": true
}/*EDITMODE-END*/;

function Router() {
  const app = useApp();
  const route = app.current;

  // Onboarding screens are full-bleed (no tab bar)
  const isOnboard = route.startsWith('onboarding');
  const isThread = route === 'chats-thread';

  let screen;
  switch (route) {
    case 'onboarding-welcome': screen = <FC_OnboardWelcome/>; break;
    case 'onboarding-auth': screen = <FC_OnboardAuth/>; break;
    case 'onboarding-profile': screen = <FC_OnboardProfile/>; break;
    case 'discover': screen = <FC_Discover/>; break;
    case 'detail': screen = <FC_Detail/>; break;
    case 'create': screen = <FC_Create/>; break;
    case 'mis': screen = <FC_Mis/>; break;
    case 'chats-list': screen = <FC_ChatList/>; break;
    case 'chats-thread': screen = <FC_Thread/>; break;
    case 'perfil': screen = <FC_Profile/>; break;
    default: screen = <FC_Discover/>;
  }

  return (
    <div style={{
      minHeight: '100%', display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        {screen}
      </div>
      {!isOnboard && !isThread && <FC_TabBar/>}
    </div>
  );
}

// ─── Tweaks panel ──────────────────────────────────────────
function ForestTweaks() {
  const [tw, setTw] = useTweaks(TWEAK_DEFAULTS);
  // Apply tweaks to the context shared by the app shell.
  return (
    <TweaksCtx.Provider value={tw}>
      <AppProvider>
        <PhoneStage tweaks={tw}/>
      </AppProvider>
      <TweaksPanel>
        <TweakSection label="Layout"/>
        <TweakRadio
          label="Densidad"
          value={tw.density}
          onChange={(v) => setTw('density', v)}
          options={[
            { value: 'compact', label: 'Compacta' },
            { value: 'spacious', label: 'Cómoda' },
          ]}
        />
        <TweakSection label="Color"/>
        <TweakColor
          label="Acento"
          value={FC_ACCENTS[tw.accent]?.color || '#A3BFAD'}
          onChange={(v) => {
            const entry = Object.entries(FC_ACCENTS).find(([_, p]) => p.color === v);
            setTw('accent', entry ? entry[0] : 'sage');
          }}
          options={['#A3BFAD', '#D65D4A', '#EFE9D8']}
        />
        <TweakSection label="Saltar a pantalla"/>
        <TweakNav/>
      </TweaksPanel>
    </TweaksCtx.Provider>
  );
}

// Lets the user jump straight to any screen from the Tweaks panel.
function TweakNav() {
  const app = useApp();
  const routes = [
    { id: 'onboarding-welcome', label: 'Onboarding' },
    { id: 'discover', label: 'Descubre' },
    { id: 'detail', label: 'Detalle de salida' },
    { id: 'mis', label: 'Mis salidas' },
    { id: 'create', label: 'Nueva salida' },
    { id: 'chats-list', label: 'Chats' },
    { id: 'chats-thread', label: 'Conversación' },
    { id: 'perfil', label: 'Perfil' },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
      {routes.map((r) => (
        <button key={r.id} onClick={() => app.replace(r.id)} style={{
          padding: '8px 10px', borderRadius: 6,
          background: app.current === r.id ? '#1D3D32' : 'rgba(0,0,0,0.04)',
          color: app.current === r.id ? '#FFFDF5' : '#1D3D32',
          fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 500,
          letterSpacing: 0.05 + 'em', textTransform: 'uppercase',
          border: '1px solid rgba(0,0,0,0.08)', cursor: 'pointer',
        }}>{r.label}</button>
      ))}
    </div>
  );
}

// Stage: the iPhone bezel centered on a calm backdrop.
function PhoneStage({ tweaks }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: `radial-gradient(ellipse at 50% 0%, #244C3F 0%, #0F2820 80%)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 20px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 48, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Marquee/>
        <FC_Phone>
          <Router/>
        </FC_Phone>
      </div>
    </div>
  );
}

function Marquee() {
  return (
    <div style={{
      maxWidth: 340, color: '#EFE9D8',
      display: 'flex', flexDirection: 'column', gap: 14,
    }}>
      <span className="eyebrow" style={{ color: '#A3BFAD' }}>Tee Time · Forest Club</span>
      <h1 style={{
        fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 56, lineHeight: 0.92,
        letterSpacing: '-0.025em', margin: 0,
      }}>Encuentra tu cuarteto.</h1>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 17, fontStyle: 'italic', lineHeight: 1.4,
        color: '#A3BFAD',
      }}>
        Prototipo interactivo. Toca cualquier tarjeta para abrirla, únete a una salida, abre el chat
        del grupo y envía un mensaje real.
      </div>
      <hr className="hairline-on-dark" style={{ marginTop: 6 }}/>
      <div style={{ fontSize: 12.5, color: '#A3BFAD', lineHeight: 1.6 }}>
        <strong style={{ color: '#FFFDF5', fontWeight: 500 }}>Empieza por:</strong> el onboarding,
        luego "Descubre". Usa los Tweaks para cambiar la densidad de las tarjetas o probar otros
        acentos (sage / clay / bone).
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ForestTweaks/>);
