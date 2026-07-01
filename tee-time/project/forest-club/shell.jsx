// Forest Club — shared shell, palette, chrome, primitives.

const FC_BASE_PAL = {
  bg: '#1D3D32',
  bgRaised: '#244C3F',
  bgDeep: '#0F2820',
  bgInput: '#1A332B',
  card: '#244C3F',
  cardHi: '#2A5849',
  ink: '#FFFDF5',
  inkSoft: '#EFE9D8',
  mute: '#A3BFAD',
  muteDeep: '#7E9A8A',
  line: 'rgba(255,253,245,0.16)',
  lineSoft: 'rgba(255,253,245,0.08)',
  sage: '#A3BFAD',
  sageDeep: '#88AA92',
  clay: '#D65D4A',
  cream: '#FFFDF5',
  bone: '#EFE9D8',
  forest: '#1D3D32',
};

// Accent swap (driven by Tweaks).
const FC_ACCENTS = {
  sage: { color: '#A3BFAD', on: '#1D3D32' },
  clay: { color: '#D65D4A', on: '#FFFDF5' },
  bone: { color: '#EFE9D8', on: '#1D3D32' },
};

const FC_TOP = 54;
const FC_BOTTOM = 34;

// ─── Theme context ──────────────────────────────────────────
const TweaksCtx = React.createContext({
  density: 'spacious',
  accent: 'sage',
  photos: true,
});
const useTw = () => React.useContext(TweaksCtx);
const useAccent = () => {
  const { accent } = useTw();
  return FC_ACCENTS[accent] || FC_ACCENTS.sage;
};

// Density helper — returns the appropriate value for compact / spacious.
const useDens = (compact, spacious) => {
  const { density } = useTw();
  return density === 'compact' ? compact : spacious;
};

// ─── App router context ─────────────────────────────────────
const AppCtx = React.createContext(null);
const useApp = () => React.useContext(AppCtx);

function AppProvider({ children, initialRoute = 'onboarding-welcome' }) {
  const [history, setHistory] = React.useState([initialRoute]);
  const [tabRoute, setTabRoute] = React.useState('discover');
  const [joinedIds, setJoinedIds] = React.useState(new Set(['cccvm']));
  const [messages, setMessages] = React.useState(JSON.parse(JSON.stringify(CHAT_THREADS)));
  const [selectedTtId, setSelectedTtId] = React.useState('cccvm');
  const [selectedThreadId, setSelectedThreadId] = React.useState('cccvm');
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [misTab, setMisTab] = React.useState('proximas');
  const [profile, setProfile] = React.useState({
    name: 'Alex Vaughton', hcp: 28, initial: 'A',
    homeCourse: 'Club de Campo Villa de Madrid',
    bio: 'Vuelvo al golf después de cinco años. Buscando ronda tranquila los fines de semana.',
  });

  const current = history[history.length - 1];
  const push = (r) => setHistory((h) => [...h, r]);
  const replace = (r) => setHistory([r]);
  const pop = () => setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
  const setTab = (r) => { setTabRoute(r); setHistory([r]); };

  const join = (id) => setJoinedIds((s) => new Set([...s, id]));
  const leave = (id) => setJoinedIds((s) => { const n = new Set(s); n.delete(id); return n; });

  const sendMessage = (threadId, text) => {
    setMessages((m) => ({
      ...m,
      [threadId]: [
        ...(m[threadId] || []),
        { from: 'me', name: 'Tú', text, time: new Date().toTimeString().slice(0, 5), isMe: true },
      ],
    }));
  };

  return (
    <AppCtx.Provider value={{
      current, history, push, replace, pop, setTab, tabRoute,
      joinedIds, join, leave,
      messages, sendMessage,
      selectedTtId, setSelectedTtId,
      selectedThreadId, setSelectedThreadId,
      filterOpen, setFilterOpen,
      misTab, setMisTab,
      profile, setProfile,
    }}>
      {children}
    </AppCtx.Provider>
  );
}

// ─── Phone shell ────────────────────────────────────────────
function FC_Phone({ children }) {
  return (
    <IOSDevice width={402} height={874} dark={true}>
      <div style={{ minHeight: '100%', background: FC_BASE_PAL.bg, position: 'relative' }}>
        {children}
      </div>
    </IOSDevice>
  );
}

// ─── Header chrome ──────────────────────────────────────────
function FC_Header({ eyebrow, title, caption, right, compact }) {
  return (
    <div style={{
      padding: compact ? `${FC_TOP + 12}px 24px 18px` : `${FC_TOP + 16}px 24px 22px`,
      borderBottom: `1px solid ${FC_BASE_PAL.lineSoft}`,
      background: FC_BASE_PAL.bg,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? 10 : 14, minWidth: 0 }}>
          {eyebrow && <span className="eyebrow" style={{ color: FC_BASE_PAL.sage }}>{eyebrow}</span>}
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 400,
            fontSize: compact ? 38 : 48, lineHeight: 0.95, letterSpacing: '-0.02em',
            margin: 0, color: FC_BASE_PAL.ink,
          }}>{title}</h1>
          {caption && <div style={{ fontSize: 13, color: FC_BASE_PAL.mute, letterSpacing: 0.1 }}>{caption}</div>}
        </div>
        {right && <div style={{ display: 'flex', gap: 10, paddingTop: 4 }}>{right}</div>}
      </div>
    </div>
  );
}

function FC_IconBtn({ icon, onClick, badge }) {
  return (
    <button onClick={onClick} style={{
      width: 38, height: 38, borderRadius: 999,
      border: `1px solid ${FC_BASE_PAL.line}`, background: 'transparent',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      color: FC_BASE_PAL.ink, position: 'relative',
    }}>
      <Icon name={icon} size={17} stroke={1.4}/>
      {badge ? (
        <span style={{
          position: 'absolute', top: 4, right: 4, width: 7, height: 7, borderRadius: 999,
          background: FC_BASE_PAL.clay, border: `1.5px solid ${FC_BASE_PAL.bg}`,
        }}/>
      ) : null}
    </button>
  );
}

// Back button — a leading icon button paired with a small route label.
function FC_TopBar({ label, onBack, right }) {
  return (
    <div style={{
      padding: `${FC_TOP + 8}px 18px 12px`,
      display: 'flex', alignItems: 'center', gap: 14,
      borderBottom: `1px solid ${FC_BASE_PAL.lineSoft}`,
      background: FC_BASE_PAL.bg,
    }}>
      <button onClick={onBack} style={{
        width: 38, height: 38, borderRadius: 999, border: `1px solid ${FC_BASE_PAL.line}`,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        color: FC_BASE_PAL.ink,
      }}>
        <Icon name="back" size={16} stroke={1.5}/>
      </button>
      <div style={{
        flex: 1, fontFamily: 'var(--font-display)', fontSize: 11,
        letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: FC_BASE_PAL.mute,
      }}>{label}</div>
      {right}
    </div>
  );
}

// ─── Bottom tab bar ─────────────────────────────────────────
function FC_TabBar() {
  const app = useApp();
  const acc = useAccent();
  const tabs = [
    { id: 'discover', label: 'Descubre', icon: 'compass' },
    { id: 'mis', label: 'Mis salidas', icon: 'calendar' },
    { id: 'create', label: '', icon: 'plus-thin', fab: true },
    { id: 'chats-list', tabKey: 'chats', label: 'Chats', icon: 'chat' },
    { id: 'perfil', label: 'Perfil', icon: 'user' },
  ];
  // Determine which tab is "active" from current route prefix.
  const matchTab = (route) => {
    if (route.startsWith('onboarding')) return null;
    if (route === 'discover' || route === 'detail' || route === 'filter') return 'discover';
    if (route === 'mis') return 'mis';
    if (route === 'create') return 'create';
    if (route === 'chats-list' || route === 'chats-thread') return 'chats';
    if (route === 'perfil') return 'perfil';
    return null;
  };
  const activeTab = matchTab(app.current);

  return (
    <div style={{
      position: 'sticky', bottom: 0, marginTop: 'auto',
      background: FC_BASE_PAL.bgDeep, borderTop: `1px solid ${FC_BASE_PAL.lineSoft}`,
      paddingTop: 10, paddingBottom: FC_BOTTOM,
      display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start',
      zIndex: 5,
    }}>
      {tabs.map((t) => {
        const matchKey = t.tabKey || t.id;
        const isActive = activeTab === matchKey;
        if (t.fab) {
          return (
            <button key={t.id} onClick={() => app.setTab('create')} style={{
              width: 56, height: 56, borderRadius: 999,
              background: FC_BASE_PAL.cream, color: FC_BASE_PAL.forest,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              marginTop: -22,
              boxShadow: '0 10px 22px -8px rgba(0,0,0,0.45)',
            }}>
              <Icon name="plus-thin" size={22} stroke={1.6}/>
            </button>
          );
        }
        return (
          <button key={t.id} onClick={() => app.setTab(t.id)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: isActive ? FC_BASE_PAL.cream : FC_BASE_PAL.mute, paddingTop: 2,
            background: 'transparent',
          }}>
            <Icon name={t.icon} size={20} stroke={isActive ? 1.6 : 1.3}/>
            <div style={{
              fontSize: 10.5, letterSpacing: 0.4, fontFamily: 'var(--font-display)',
              textTransform: 'uppercase', fontWeight: isActive ? 700 : 400,
            }}>{t.label}</div>
            {isActive && <div style={{ width: 4, height: 4, borderRadius: 999, background: acc.color, marginTop: 1 }}/>}
          </button>
        );
      })}
    </div>
  );
}

// ─── Primitives ────────────────────────────────────────────
function FC_Chip({ children, icon, sage, clay, soft }) {
  const acc = useAccent();
  const bg = sage ? acc.color : 'transparent';
  const fg = sage ? acc.on : FC_BASE_PAL.inkSoft;
  return (
    <span style={{
      fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 500,
      letterSpacing: 0.3, padding: '5px 10px', borderRadius: 999,
      display: 'inline-flex', alignItems: 'center', gap: 5,
      border: sage ? `1px solid ${acc.color}` : `1px solid ${FC_BASE_PAL.line}`,
      background: bg, color: fg, whiteSpace: 'nowrap',
    }}>
      {icon && <Icon name={icon} size={11} stroke={1.6}/>}
      {children}
    </span>
  );
}

function FC_Avatar({ player, size = 30, empty, host }) {
  if (empty) {
    return (
      <div className="av" style={{
        width: size, height: size, background: 'transparent',
        border: `1px dashed ${FC_BASE_PAL.line}`, color: FC_BASE_PAL.mute,
      }}>
        <Icon name="users" size={size * 0.5} stroke={1.4}/>
      </div>
    );
  }
  const isHost = host ?? player?.host;
  return (
    <div className="av" style={{
      width: size, height: size,
      background: isHost ? FC_BASE_PAL.sage : FC_BASE_PAL.cream,
      color: FC_BASE_PAL.forest,
      fontSize: size * 0.42, letterSpacing: 0.5,
    }}>{player?.initial || '?'}</div>
  );
}

// Eyebrow helper for section labels.
function FC_Eyebrow({ children, color = FC_BASE_PAL.sage, style }) {
  return (
    <span className="eyebrow" style={{ color, ...style }}>{children}</span>
  );
}

// Primary CTA (cream pill on forest).
function FC_Primary({ children, onClick, full, dark }) {
  return (
    <button onClick={onClick} style={{
      background: dark ? FC_BASE_PAL.forest : FC_BASE_PAL.cream,
      color: dark ? FC_BASE_PAL.cream : FC_BASE_PAL.forest,
      fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600,
      letterSpacing: 0.14 + 'em', textTransform: 'uppercase',
      padding: '16px 22px', borderRadius: 999,
      width: full ? '100%' : 'auto',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    }}>{children}</button>
  );
}

function FC_Ghost({ children, onClick, full, danger }) {
  return (
    <button onClick={onClick} style={{
      background: 'transparent',
      color: danger ? FC_BASE_PAL.clay : FC_BASE_PAL.mute,
      fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 500,
      letterSpacing: 0.12 + 'em', textTransform: 'uppercase',
      padding: '14px 20px',
      width: full ? '100%' : 'auto',
    }}>{children}</button>
  );
}

Object.assign(window, {
  FC_BASE_PAL, FC_TOP, FC_BOTTOM,
  TweaksCtx, useTw, useAccent, useDens,
  AppCtx, useApp, AppProvider,
  FC_Phone, FC_Header, FC_IconBtn, FC_TopBar, FC_TabBar,
  FC_Chip, FC_Avatar, FC_Eyebrow, FC_Primary, FC_Ghost,
});
