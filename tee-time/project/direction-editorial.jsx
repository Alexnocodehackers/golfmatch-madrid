// Direction A — Editorial Cream
// Magazine-style: huge Morion numerals as the hero of each tee time.
// Cream surface, hairline borders, sage as the single accent.

const A_PAL = {
  bg: '#FFFDF5',          // cream
  bgAlt: '#F8F4EA',
  card: '#FFFFFF',
  ink: '#1A1A1A',
  inkSoft: '#262626',
  mute: '#7C7C7C',
  line: 'rgba(0,0,0,0.10)',
  lineSoft: 'rgba(0,0,0,0.06)',
  sage: '#A3BFAD',
  sageLight: '#DEE6DA',
  sageDeep: '#88AA92',
  forest: '#1D3D32',
  clay: '#D65D4A',
  bone: '#EFE9D8',
};

const A_TOP = 54;       // clear status bar
const A_BOTTOM_NAV = 78; // tab bar height

// ────────────────────────────────────────────────────────────
// Shared chrome: top header + bottom tab bar
// ────────────────────────────────────────────────────────────
function A_Header({ eyebrow, title, caption, right }) {
  return (
    <div style={{
      paddingTop: A_TOP + 14, padding: `${A_TOP + 14}px 24px 18px`,
      borderBottom: `1px solid ${A_PAL.line}`,
      background: A_PAL.bg,
      position: 'relative',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="eyebrow" style={{ color: A_PAL.inkSoft }}>{eyebrow}</span>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 400,
            fontSize: 48, lineHeight: 0.95, letterSpacing: '-0.02em',
            margin: 0, color: A_PAL.ink,
          }}>{title}</h1>
          {caption && (
            <div style={{ fontSize: 13, color: A_PAL.mute, letterSpacing: 0.1 }}>{caption}</div>
          )}
        </div>
        {right && <div style={{ display: 'flex', gap: 10, paddingTop: 4 }}>{right}</div>}
      </div>
    </div>
  );
}

function A_HeaderIcon({ icon }) {
  return (
    <div style={{
      width: 38, height: 38, borderRadius: 999,
      border: `1px solid ${A_PAL.line}`, background: A_PAL.bg,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      color: A_PAL.ink,
    }}>
      <Icon name={icon} size={17} stroke={1.4}/>
    </div>
  );
}

function A_TabBar({ active = 'discover', onFab }) {
  const tabs = [
    { id: 'discover', label: 'Descubre', icon: 'compass' },
    { id: 'mine', label: 'Mis salidas', icon: 'calendar' },
    { id: 'create', label: '', icon: 'plus-thin', fab: true },
    { id: 'chat', label: 'Chats', icon: 'chat' },
    { id: 'profile', label: 'Perfil', icon: 'user' },
  ];
  return (
    <div style={{
      position: 'sticky', bottom: 0, marginTop: 'auto',
      background: A_PAL.bg, borderTop: `1px solid ${A_PAL.line}`,
      paddingTop: 10, paddingBottom: 34,
      display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start',
      zIndex: 5,
    }}>
      {tabs.map((t) => {
        const isActive = t.id === active;
        if (t.fab) {
          return (
            <div key={t.id} onClick={onFab} style={{
              width: 56, height: 56, borderRadius: 999,
              background: A_PAL.ink, color: A_PAL.bg,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              marginTop: -22, cursor: 'pointer',
              boxShadow: '0 8px 20px -8px rgba(0,0,0,0.4)',
            }}>
              <Icon name="plus-thin" size={22} stroke={1.6}/>
            </div>
          );
        }
        return (
          <div key={t.id} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: isActive ? A_PAL.ink : A_PAL.mute, paddingTop: 2,
          }}>
            <Icon name={t.icon} size={20} stroke={isActive ? 1.6 : 1.3}/>
            <div style={{
              fontSize: 10.5, letterSpacing: 0.4,
              fontFamily: 'var(--font-display)',
              textTransform: 'uppercase', fontWeight: isActive ? 700 : 400,
            }}>{t.label}</div>
            {isActive && <div style={{ width: 4, height: 4, borderRadius: 999, background: A_PAL.sageDeep, marginTop: 1 }}/>}
          </div>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Reusable bits
// ────────────────────────────────────────────────────────────
function A_Chip({ children, icon, dark, sage }) {
  const styles = {
    fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 500,
    letterSpacing: 0.3, padding: '5px 10px', borderRadius: 999,
    display: 'inline-flex', alignItems: 'center', gap: 5,
    border: `1px solid ${A_PAL.line}`,
    background: sage ? A_PAL.sageLight : 'transparent',
    color: A_PAL.inkSoft,
    whiteSpace: 'nowrap',
  };
  return (
    <span style={styles}>
      {icon && <Icon name={icon} size={11} stroke={1.6}/>}
      {children}
    </span>
  );
}

function A_Avatar({ player, size = 30, empty }) {
  if (empty) {
    return (
      <div className="av" style={{
        width: size, height: size, background: 'transparent',
        border: `1px dashed ${A_PAL.line}`, color: A_PAL.mute,
        fontSize: size * 0.4,
      }}>
        <Icon name="users" size={size * 0.5} stroke={1.4}/>
      </div>
    );
  }
  return (
    <div className="av" style={{
      width: size, height: size,
      background: player.host ? A_PAL.sageDeep : A_PAL.sageLight,
      color: player.host ? '#FFF' : A_PAL.forest,
      fontSize: size * 0.42, letterSpacing: 0.5,
    }}>{player.initial}</div>
  );
}

function A_DateMarker({ tt }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
      gap: 2, width: 64, flexShrink: 0,
    }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 11,
        letterSpacing: 0.16 + 'em', color: A_PAL.mute,
        textTransform: 'uppercase',
      }}>{tt.dayLabel}</div>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 56, fontWeight: 400,
        color: A_PAL.ink, lineHeight: 0.86, letterSpacing: '-0.04em',
      }}>{tt.dateNum}</div>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 10.5,
        letterSpacing: 0.16 + 'em', color: A_PAL.mute,
        textTransform: 'uppercase', marginTop: 2,
      }}>{tt.monthLabel}</div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Discover card
// ────────────────────────────────────────────────────────────
function A_TeeTimeCard({ tt }) {
  const slotsLeft = tt.capacity - tt.players.length;
  return (
    <div style={{
      background: A_PAL.card, border: `1px solid ${A_PAL.line}`,
      borderRadius: 4, padding: 18,
      display: 'flex', flexDirection: 'column', gap: 14,
    }}>
      <div style={{ display: 'flex', gap: 16 }}>
        <A_DateMarker tt={tt}/>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 22, color: A_PAL.ink,
              letterSpacing: '-0.01em', lineHeight: 1,
            }}>{tt.time}</div>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 11, color: A_PAL.inkSoft,
              letterSpacing: 0.16 + 'em', textTransform: 'uppercase',
            }}>{tt.players.length}/{tt.capacity}</div>
          </div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 17, lineHeight: 1.15,
            color: A_PAL.ink, letterSpacing: '-0.01em', textWrap: 'balance',
          }}>{tt.course}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: A_PAL.mute, fontSize: 12 }}>
            <Icon name="pin" size={11} stroke={1.4}/>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tt.locationShort} · {tt.distanceKm} km</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        <A_Chip icon="flag">{tt.holes} hoyos</A_Chip>
        <A_Chip icon={tt.transport === 'Buggy' ? 'cart' : 'walk'}>{tt.transport}</A_Chip>
        <A_Chip>Hcp {tt.hcpMin}–{tt.hcpMax}</A_Chip>
      </div>

      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 14, fontStyle: 'italic',
        color: A_PAL.inkSoft, letterSpacing: 0, lineHeight: 1.4,
        paddingLeft: 12, borderLeft: `1px solid ${A_PAL.line}`,
      }}>"{tt.notes}"</div>

      <hr className="hairline" style={{ background: A_PAL.lineSoft, margin: 0 }}/>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: -8 }}>
          {Array.from({ length: tt.capacity }).map((_, i) => {
            const p = tt.players[i];
            return (
              <div key={i} style={{ marginLeft: i === 0 ? 0 : -6, border: `2px solid ${A_PAL.card}`, borderRadius: 999 }}>
                <A_Avatar player={p} empty={!p} size={26}/>
              </div>
            );
          })}
          <div style={{ fontSize: 11, color: A_PAL.mute, marginLeft: 8, letterSpacing: 0.4 }}>
            {slotsLeft === 0 ? 'Completa' : `${slotsLeft} plaza${slotsLeft === 1 ? '' : 's'}`}
          </div>
        </div>
        <button style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          fontFamily: 'var(--font-display)', fontSize: 13,
          letterSpacing: 0.1 + 'em', textTransform: 'uppercase',
          color: A_PAL.ink,
        }}>
          Únete <Icon name="arrow-right" size={13} stroke={1.5}/>
        </button>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Screen: Discover
// ────────────────────────────────────────────────────────────
function A_Discover() {
  return (
    <div style={{
      background: A_PAL.bg, minHeight: '100%',
      display: 'flex', flexDirection: 'column',
    }}>
      <A_Header
        eyebrow="GolfMatch Madrid"
        title="Descubre"
        caption="Hándicap 28 · 3 salidas en tu rango"
        right={<>
          <A_HeaderIcon icon="filter"/>
          <A_HeaderIcon icon="bell"/>
        </>}
      />
      <div style={{ padding: '18px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {TEE_TIMES.slice(0, 3).map((tt) => <A_TeeTimeCard key={tt.id} tt={tt}/>)}
      </div>
      <A_TabBar active="discover"/>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Screen: Detail
// ────────────────────────────────────────────────────────────
function A_Detail() {
  const tt = TEE_TIMES[0];
  return (
    <div style={{ background: A_PAL.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Compact top bar with back */}
      <div style={{
        paddingTop: A_TOP + 8, padding: `${A_TOP + 8}px 18px 12px`,
        display: 'flex', alignItems: 'center', gap: 14,
        borderBottom: `1px solid ${A_PAL.lineSoft}`,
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 999, border: `1px solid ${A_PAL.line}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="back" size={16} stroke={1.5}/>
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 11,
          letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: A_PAL.mute,
        }}>Detalle de salida</div>
      </div>

      {/* Editorial hero — date + course as masthead */}
      <div style={{ padding: '28px 24px 12px', position: 'relative' }}>
        <span className="eyebrow" style={{ color: A_PAL.inkSoft, marginBottom: 12, display: 'inline-flex' }}>
          {tt.weekdayLong}, {tt.dateNum} de {tt.monthLong}
        </span>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 400,
          fontSize: 40, lineHeight: 0.94, letterSpacing: '-0.025em',
          margin: '14px 0 18px', color: A_PAL.ink,
        }}>{tt.course}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: A_PAL.mute, fontSize: 13 }}>
          <Icon name="pin" size={12} stroke={1.4}/>
          <span>{tt.location}</span>
        </div>
      </div>

      {/* Time + slots — sage band */}
      <div style={{ margin: '14px 18px 0', padding: '18px 22px',
        background: A_PAL.sageLight, borderRadius: 4,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 11,
            letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: A_PAL.forest,
            marginBottom: 4,
          }}>Salida</div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 44, lineHeight: 0.9,
            letterSpacing: '-0.03em', color: A_PAL.forest,
          }}>{tt.time}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 11,
            letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: A_PAL.forest,
            marginBottom: 4,
          }}>Cuarteto</div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 44, lineHeight: 0.9,
            letterSpacing: '-0.03em', color: A_PAL.forest,
          }}>{tt.players.length}<span style={{ color: A_PAL.sageDeep }}>/{tt.capacity}</span></div>
        </div>
      </div>

      {/* Meta chips */}
      <div style={{ padding: '16px 24px 4px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <A_Chip icon="flag">{tt.holes} hoyos</A_Chip>
        <A_Chip icon={tt.transport === 'Buggy' ? 'cart' : 'walk'}>{tt.transport}</A_Chip>
        <A_Chip>Hcp {tt.hcpMin}–{tt.hcpMax}</A_Chip>
      </div>

      {/* Notes */}
      <div style={{ padding: '16px 24px 8px' }}>
        <div className="eyebrow" style={{ color: A_PAL.mute, marginBottom: 8 }}>Notas del anfitrión</div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 19, lineHeight: 1.3,
          fontStyle: 'italic', color: A_PAL.ink, letterSpacing: '-0.005em',
        }}>"{tt.notes}"</div>
      </div>

      {/* Players grid */}
      <div style={{ padding: '20px 24px 8px' }}>
        <div className="eyebrow" style={{ color: A_PAL.mute, marginBottom: 12 }}>
          Jugadores · {tt.players.length}/{tt.capacity}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {Array.from({ length: tt.capacity }).map((_, i) => {
            const p = tt.players[i];
            if (!p) return (
              <div key={i} style={{
                border: `1px dashed ${A_PAL.line}`, borderRadius: 4,
                padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
                color: A_PAL.mute,
              }}>
                <Icon name="users" size={16} stroke={1.4}/>
                <div style={{ fontSize: 13 }}>Plaza libre</div>
              </div>
            );
            return (
              <div key={i} style={{
                background: A_PAL.card, border: `1px solid ${A_PAL.line}`, borderRadius: 4,
                padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <A_Avatar player={p} size={34}/>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: 14, lineHeight: 1.1,
                    color: A_PAL.ink, letterSpacing: '-0.005em',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: A_PAL.mute, marginTop: 2, letterSpacing: 0.3 }}>
                    Hcp {p.hcp}{p.host ? ' · Anfitrión' : ''}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTAs */}
      <div style={{ padding: '20px 24px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button style={{
          background: A_PAL.ink, color: A_PAL.bg,
          fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600,
          letterSpacing: 0.14 + 'em', textTransform: 'uppercase',
          padding: '16px 20px', borderRadius: 999,
        }}>Abrir chat del grupo</button>
        <button style={{
          background: 'transparent', color: A_PAL.ink,
          fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 500,
          letterSpacing: 0.12 + 'em', textTransform: 'uppercase',
          padding: '12px 20px',
        }}>Salir de esta salida</button>
      </div>

      <div style={{ flex: 1 }}/>
      <A_TabBar active="discover"/>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Screen: Chat list
// ────────────────────────────────────────────────────────────
function A_ChatList() {
  const items = [
    { tt: TEE_TIMES[0], preview: 'Carlos: Dos buggies a mi nombre, ya os l...', time: 'Ahora', unread: 2 },
    { tt: TEE_TIMES[3], preview: 'Pablo: ¿Confirmamos desayuno a las 8?', time: 'Ayer', unread: 0 },
    { tt: TEE_TIMES[2], preview: 'Tú: Me apunto al 9 hoyos', time: 'Mié', unread: 0 },
  ];
  return (
    <div style={{ background: A_PAL.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <A_Header
        eyebrow="Conversaciones"
        title="Chats"
        caption="Salidas activas · 3 grupos"
      />
      <div style={{ padding: '8px 0 24px' }}>
        {items.map(({ tt, preview, time, unread }, idx) => (
          <div key={tt.id} style={{
            padding: '18px 24px',
            borderBottom: idx < items.length - 1 ? `1px solid ${A_PAL.lineSoft}` : 'none',
            display: 'flex', gap: 14, alignItems: 'flex-start',
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 4,
              background: A_PAL.sageLight, color: A_PAL.forest,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
              fontFamily: 'var(--font-display)', fontSize: 19, letterSpacing: '-0.02em',
            }}>{tt.dateNum}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 16,
                  letterSpacing: '-0.01em', color: A_PAL.ink, lineHeight: 1.1,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>{tt.courseShort}</div>
                <div style={{ fontSize: 11, color: A_PAL.mute, letterSpacing: 0.4, flexShrink: 0 }}>{time}</div>
              </div>
              <div style={{
                fontSize: 12.5, color: A_PAL.mute, marginTop: 4,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>{preview}</div>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 10.5,
                  letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: A_PAL.mute,
                }}>{tt.weekdayLong}, {tt.dateNum} · {tt.time}</div>
                {unread > 0 && (
                  <div style={{
                    minWidth: 20, height: 20, borderRadius: 999, padding: '0 6px',
                    background: A_PAL.sageDeep, color: '#FFF',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontWeight: 600,
                  }}>{unread}</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ flex: 1 }}/>
      <A_TabBar active="chat"/>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Screen: Chat thread
// ────────────────────────────────────────────────────────────
function A_ChatThread() {
  const tt = TEE_TIMES[0];
  const msgs = CHAT_THREADS[tt.id];
  return (
    <div style={{ background: A_PAL.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        paddingTop: A_TOP + 8, padding: `${A_TOP + 8}px 16px 12px`,
        background: A_PAL.bg, borderBottom: `1px solid ${A_PAL.line}`,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 999, border: `1px solid ${A_PAL.line}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="back" size={16} stroke={1.5}/>
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: 4,
          background: A_PAL.sageLight, color: A_PAL.forest,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)', fontSize: 17, letterSpacing: '-0.02em',
        }}>{tt.dateNum}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 16, color: A_PAL.ink,
            letterSpacing: '-0.01em', lineHeight: 1.1,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{tt.courseShort}</div>
          <div style={{ fontSize: 11, color: A_PAL.mute, marginTop: 3, letterSpacing: 0.3 }}>
            {tt.weekdayLong}, {tt.dateNum} {tt.monthLong} · {tt.time}
          </div>
        </div>
        <Icon name="users" size={20} stroke={1.4} style={{ color: A_PAL.inkSoft }}/>
      </div>

      <div style={{ flex: 1, padding: '20px 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ textAlign: 'center' }}>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: 11,
            letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: A_PAL.mute,
            padding: '4px 12px', background: A_PAL.bgAlt, borderRadius: 999,
          }}>Miércoles · 19:42</span>
        </div>

        {msgs.map((m, i) => {
          const isMe = m.isMe;
          const showAvatar = !isMe && (i === 0 || msgs[i - 1].from !== m.from);
          const showName = showAvatar;
          return (
            <div key={i} style={{
              display: 'flex', gap: 10,
              flexDirection: isMe ? 'row-reverse' : 'row',
              alignItems: 'flex-end',
            }}>
              {!isMe && (
                <div style={{ width: 30, flexShrink: 0 }}>
                  {showAvatar && <A_Avatar player={{ initial: m.name[0], host: m.from === 'carlos' }} size={30}/>}
                </div>
              )}
              <div style={{ maxWidth: '76%' }}>
                {showName && !isMe && (
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: 11,
                    letterSpacing: 0.14 + 'em', textTransform: 'uppercase',
                    color: A_PAL.mute, marginBottom: 4, paddingLeft: 2,
                  }}>{m.name}</div>
                )}
                <div style={{
                  background: isMe ? A_PAL.ink : A_PAL.card,
                  color: isMe ? A_PAL.bg : A_PAL.ink,
                  border: isMe ? 'none' : `1px solid ${A_PAL.line}`,
                  borderRadius: isMe ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  padding: '10px 14px', fontSize: 14, lineHeight: 1.4,
                  letterSpacing: 0.05,
                }}>{m.text}</div>
                <div style={{
                  fontSize: 10.5, color: A_PAL.mute,
                  marginTop: 4, textAlign: isMe ? 'right' : 'left',
                  letterSpacing: 0.3, paddingLeft: isMe ? 0 : 2, paddingRight: isMe ? 2 : 0,
                }}>{m.time}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Composer */}
      <div style={{
        padding: '12px 16px 30px',
        borderTop: `1px solid ${A_PAL.line}`, background: A_PAL.bg,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 999, border: `1px solid ${A_PAL.line}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          color: A_PAL.inkSoft,
        }}>
          <Icon name="plus-thin" size={18} stroke={1.5}/>
        </div>
        <div style={{
          flex: 1, padding: '10px 16px', borderRadius: 999,
          background: A_PAL.bgAlt, color: A_PAL.mute, fontSize: 13,
        }}>Escribe un mensaje…</div>
        <div style={{
          width: 38, height: 38, borderRadius: 999, background: A_PAL.ink, color: A_PAL.bg,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="send" size={16} stroke={1.5}/>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { A_Discover, A_Detail, A_ChatList, A_ChatThread });
