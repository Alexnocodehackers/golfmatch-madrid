// Direction B — Forest Club
// Premium evening clubhouse: deep forest background, cream Morion type,
// cards on forest-2 with hairline borders. Sage as the active accent.

const B_PAL = {
  bg: '#1D3D32',          // forest
  bgRaised: '#244C3F',    // forest-2
  bgDeep: '#0F2820',
  card: '#244C3F',
  ink: '#FFFDF5',         // cream type
  inkSoft: '#EFE9D8',     // bone
  mute: '#A3BFAD',        // sage-as-mute on dark
  line: 'rgba(255,253,245,0.16)',
  lineSoft: 'rgba(255,253,245,0.08)',
  sage: '#A3BFAD',
  sageDeep: '#88AA92',
  clay: '#D65D4A',
  cream: '#FFFDF5',
  forest: '#1D3D32',
};

const B_TOP = 54;

// ────────────────────────────────────────────────────────────
function B_Header({ eyebrow, title, caption, right }) {
  return (
    <div style={{
      padding: `${B_TOP + 14}px 24px 22px`,
      borderBottom: `1px solid ${B_PAL.lineSoft}`,
      background: B_PAL.bg,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="eyebrow" style={{ color: B_PAL.sage }}>{eyebrow}</span>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 400,
            fontSize: 48, lineHeight: 0.95, letterSpacing: '-0.02em',
            margin: 0, color: B_PAL.ink,
          }}>{title}</h1>
          {caption && <div style={{ fontSize: 13, color: B_PAL.mute, letterSpacing: 0.1 }}>{caption}</div>}
        </div>
        {right && <div style={{ display: 'flex', gap: 10, paddingTop: 4 }}>{right}</div>}
      </div>
    </div>
  );
}

function B_HeaderIcon({ icon }) {
  return (
    <div style={{
      width: 38, height: 38, borderRadius: 999,
      border: `1px solid ${B_PAL.line}`, background: 'transparent',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      color: B_PAL.ink,
    }}>
      <Icon name={icon} size={17} stroke={1.4}/>
    </div>
  );
}

function B_TabBar({ active = 'discover', onFab }) {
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
      background: B_PAL.bgDeep, borderTop: `1px solid ${B_PAL.lineSoft}`,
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
              background: B_PAL.cream, color: B_PAL.forest,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              marginTop: -22,
              boxShadow: '0 10px 22px -8px rgba(0,0,0,0.45)',
            }}>
              <Icon name="plus-thin" size={22} stroke={1.6}/>
            </div>
          );
        }
        return (
          <div key={t.id} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: isActive ? B_PAL.cream : B_PAL.mute, paddingTop: 2,
          }}>
            <Icon name={t.icon} size={20} stroke={isActive ? 1.6 : 1.3}/>
            <div style={{
              fontSize: 10.5, letterSpacing: 0.4,
              fontFamily: 'var(--font-display)',
              textTransform: 'uppercase', fontWeight: isActive ? 700 : 400,
            }}>{t.label}</div>
            {isActive && <div style={{ width: 4, height: 4, borderRadius: 999, background: B_PAL.sage, marginTop: 1 }}/>}
          </div>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function B_Chip({ children, icon }) {
  return (
    <span style={{
      fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 500,
      letterSpacing: 0.3, padding: '5px 10px', borderRadius: 999,
      display: 'inline-flex', alignItems: 'center', gap: 5,
      border: `1px solid ${B_PAL.line}`,
      background: 'transparent', color: B_PAL.inkSoft,
      whiteSpace: 'nowrap',
    }}>
      {icon && <Icon name={icon} size={11} stroke={1.6}/>}
      {children}
    </span>
  );
}

function B_Avatar({ player, size = 30, empty }) {
  if (empty) {
    return (
      <div className="av" style={{
        width: size, height: size, background: 'transparent',
        border: `1px dashed ${B_PAL.line}`, color: B_PAL.mute,
      }}>
        <Icon name="users" size={size * 0.5} stroke={1.4}/>
      </div>
    );
  }
  return (
    <div className="av" style={{
      width: size, height: size,
      background: player.host ? B_PAL.sage : B_PAL.cream,
      color: B_PAL.forest,
      fontSize: size * 0.42, letterSpacing: 0.5,
    }}>{player.initial}</div>
  );
}

// ────────────────────────────────────────────────────────────
function B_TeeTimeCard({ tt }) {
  const slotsLeft = tt.capacity - tt.players.length;
  return (
    <div style={{
      background: B_PAL.card, border: `1px solid ${B_PAL.line}`,
      borderRadius: 10, overflow: 'hidden',
    }}>
      {/* Top strip: date + time */}
      <div style={{
        padding: '16px 18px 14px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: `1px solid ${B_PAL.lineSoft}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 11,
            letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: B_PAL.mute,
          }}>{tt.dayLabel} {tt.dateNum} {tt.monthLabel.slice(0, 3)}</div>
          <div style={{ width: 3, height: 3, borderRadius: 999, background: B_PAL.mute }}/>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 22,
            letterSpacing: '-0.02em', color: B_PAL.cream,
          }}>{tt.time}</div>
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 11,
          letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: B_PAL.sage,
        }}>{tt.players.length}/{tt.capacity}</div>
      </div>

      {/* Course masthead */}
      <div style={{ padding: '18px 18px 14px' }}>
        <h3 style={{
          fontFamily: 'var(--font-display)', fontWeight: 400,
          fontSize: 22, lineHeight: 1.1, letterSpacing: '-0.015em',
          margin: 0, color: B_PAL.cream, textWrap: 'balance',
        }}>{tt.course}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: B_PAL.mute, fontSize: 12, marginTop: 6 }}>
          <Icon name="pin" size={11} stroke={1.4}/>
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {tt.locationShort} · {tt.distanceKm} km
          </span>
        </div>
      </div>

      {/* Chips */}
      <div style={{ padding: '0 18px 14px', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <B_Chip icon="flag">{tt.holes} hoyos</B_Chip>
        <B_Chip icon={tt.transport === 'Buggy' ? 'cart' : 'walk'}>{tt.transport}</B_Chip>
        <B_Chip>Hcp {tt.hcpMin}–{tt.hcpMax}</B_Chip>
      </div>

      {/* Footer: players + CTA */}
      <div style={{
        padding: '14px 18px 16px', borderTop: `1px solid ${B_PAL.lineSoft}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {Array.from({ length: tt.capacity }).map((_, i) => {
            const p = tt.players[i];
            return (
              <div key={i} style={{
                marginLeft: i === 0 ? 0 : -6,
                border: `2px solid ${B_PAL.card}`, borderRadius: 999,
              }}>
                <B_Avatar player={p} empty={!p} size={26}/>
              </div>
            );
          })}
          <div style={{ fontSize: 11, color: B_PAL.mute, marginLeft: 10, letterSpacing: 0.4 }}>
            {slotsLeft === 0 ? 'Completa' : `${slotsLeft} libre${slotsLeft === 1 ? '' : 's'}`}
          </div>
        </div>
        <button style={{
          background: B_PAL.cream, color: B_PAL.forest,
          padding: '8px 16px', borderRadius: 999,
          fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600,
          letterSpacing: 0.12 + 'em', textTransform: 'uppercase',
          display: 'inline-flex', alignItems: 'center', gap: 6,
        }}>Únete <Icon name="arrow-right" size={12} stroke={1.6}/></button>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function B_Discover() {
  return (
    <div style={{ background: B_PAL.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <B_Header
        eyebrow="GolfMatch Madrid"
        title="Descubre"
        caption="Hándicap 28 · 3 salidas en tu rango"
        right={<>
          <B_HeaderIcon icon="filter"/>
          <B_HeaderIcon icon="bell"/>
        </>}
      />
      <div style={{ padding: '18px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {TEE_TIMES.slice(0, 3).map((tt) => <B_TeeTimeCard key={tt.id} tt={tt}/>)}
      </div>
      <div style={{ flex: 1 }}/>
      <B_TabBar active="discover"/>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function B_Detail() {
  const tt = TEE_TIMES[0];
  return (
    <div style={{ background: B_PAL.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        padding: `${B_TOP + 8}px 18px 12px`,
        display: 'flex', alignItems: 'center', gap: 14,
        borderBottom: `1px solid ${B_PAL.lineSoft}`,
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 999, border: `1px solid ${B_PAL.line}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: B_PAL.ink,
        }}>
          <Icon name="back" size={16} stroke={1.5}/>
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 11,
          letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: B_PAL.mute,
        }}>Detalle de salida</div>
      </div>

      {/* Hero: huge time over location */}
      <div style={{ padding: '32px 24px 8px', position: 'relative' }}>
        <span className="eyebrow" style={{ color: B_PAL.sage, marginBottom: 12, display: 'inline-flex' }}>
          {tt.weekdayLong}, {tt.dateNum} de {tt.monthLong}
        </span>
        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 96, lineHeight: 0.86,
          letterSpacing: '-0.035em', color: B_PAL.cream, margin: '18px 0 6px',
        }}>{tt.time}</div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 26, lineHeight: 1.05,
          letterSpacing: '-0.015em', color: B_PAL.cream, margin: '12px 0 8px',
          textWrap: 'balance',
        }}>{tt.course}</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: B_PAL.mute, fontSize: 13 }}>
          <Icon name="pin" size={12} stroke={1.4}/>
          <span>{tt.location}</span>
        </div>
      </div>

      {/* Chips */}
      <div style={{ padding: '18px 24px 8px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <B_Chip icon="flag">{tt.holes} hoyos</B_Chip>
        <B_Chip icon={tt.transport === 'Buggy' ? 'cart' : 'walk'}>{tt.transport}</B_Chip>
        <B_Chip>Hcp {tt.hcpMin}–{tt.hcpMax}</B_Chip>
        <B_Chip>{tt.players.length}/{tt.capacity} jugadores</B_Chip>
      </div>

      {/* Notes pulled-quote */}
      <div style={{ padding: '20px 24px 8px' }}>
        <div className="eyebrow" style={{ color: B_PAL.sage, marginBottom: 10 }}>Del anfitrión</div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 19, lineHeight: 1.3,
          fontStyle: 'italic', color: B_PAL.ink, letterSpacing: '-0.005em',
        }}>"{tt.notes}"</div>
      </div>

      {/* Players */}
      <div style={{ padding: '22px 24px 8px' }}>
        <div className="eyebrow" style={{ color: B_PAL.sage, marginBottom: 12 }}>
          Jugadores · {tt.players.length}/{tt.capacity}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {Array.from({ length: tt.capacity }).map((_, i) => {
            const p = tt.players[i];
            if (!p) return (
              <div key={i} style={{
                border: `1px dashed ${B_PAL.line}`, borderRadius: 10,
                padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
                color: B_PAL.mute,
              }}>
                <Icon name="users" size={16} stroke={1.4}/>
                <div style={{ fontSize: 13 }}>Plaza libre</div>
              </div>
            );
            return (
              <div key={i} style={{
                background: B_PAL.bgRaised, border: `1px solid ${B_PAL.line}`,
                borderRadius: 10, padding: '12px 14px',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <B_Avatar player={p} size={34}/>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: 14, lineHeight: 1.1,
                    color: B_PAL.cream, letterSpacing: '-0.005em',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: B_PAL.mute, marginTop: 2, letterSpacing: 0.3 }}>
                    Hcp {p.hcp}{p.host ? ' · Anfitrión' : ''}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTAs */}
      <div style={{ padding: '24px 24px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button style={{
          background: B_PAL.cream, color: B_PAL.forest,
          fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600,
          letterSpacing: 0.14 + 'em', textTransform: 'uppercase',
          padding: '16px 20px', borderRadius: 999,
        }}>Abrir chat del grupo</button>
        <button style={{
          color: B_PAL.mute, fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 500,
          letterSpacing: 0.12 + 'em', textTransform: 'uppercase', padding: '12px 20px',
        }}>Salir de esta salida</button>
      </div>

      <div style={{ flex: 1 }}/>
      <B_TabBar active="discover"/>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function B_ChatList() {
  const items = [
    { tt: TEE_TIMES[0], preview: 'Carlos: Dos buggies a mi nombre…', time: 'Ahora', unread: 2 },
    { tt: TEE_TIMES[3], preview: 'Pablo: ¿Confirmamos desayuno a las 8?', time: 'Ayer', unread: 0 },
    { tt: TEE_TIMES[2], preview: 'Tú: Me apunto al 9 hoyos', time: 'Mié', unread: 0 },
  ];
  return (
    <div style={{ background: B_PAL.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <B_Header eyebrow="Conversaciones" title="Chats" caption="Salidas activas · 3 grupos"/>
      <div style={{ padding: '8px 0 24px' }}>
        {items.map(({ tt, preview, time, unread }, idx) => (
          <div key={tt.id} style={{
            padding: '18px 24px',
            borderBottom: idx < items.length - 1 ? `1px solid ${B_PAL.lineSoft}` : 'none',
            display: 'flex', gap: 14, alignItems: 'flex-start',
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 10,
              background: B_PAL.bgRaised, color: B_PAL.cream,
              border: `1px solid ${B_PAL.line}`,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
              fontFamily: 'var(--font-display)', fontSize: 19, letterSpacing: '-0.02em',
            }}>{tt.dateNum}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 16,
                  letterSpacing: '-0.01em', color: B_PAL.cream, lineHeight: 1.1,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>{tt.courseShort}</div>
                <div style={{ fontSize: 11, color: B_PAL.mute, letterSpacing: 0.4, flexShrink: 0 }}>{time}</div>
              </div>
              <div style={{
                fontSize: 12.5, color: B_PAL.mute, marginTop: 4,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>{preview}</div>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 10.5,
                  letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: B_PAL.sage,
                }}>{tt.weekdayLong}, {tt.dateNum} · {tt.time}</div>
                {unread > 0 && (
                  <div style={{
                    minWidth: 20, height: 20, borderRadius: 999, padding: '0 6px',
                    background: B_PAL.sage, color: B_PAL.forest,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontWeight: 700,
                  }}>{unread}</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ flex: 1 }}/>
      <B_TabBar active="chat"/>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function B_ChatThread() {
  const tt = TEE_TIMES[0];
  const msgs = CHAT_THREADS[tt.id];
  return (
    <div style={{ background: B_PAL.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        padding: `${B_TOP + 8}px 16px 12px`,
        background: B_PAL.bg, borderBottom: `1px solid ${B_PAL.lineSoft}`,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 999, border: `1px solid ${B_PAL.line}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: B_PAL.ink,
        }}>
          <Icon name="back" size={16} stroke={1.5}/>
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: 10, background: B_PAL.bgRaised,
          border: `1px solid ${B_PAL.line}`, color: B_PAL.cream,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)', fontSize: 17, letterSpacing: '-0.02em',
        }}>{tt.dateNum}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 16, color: B_PAL.cream,
            letterSpacing: '-0.01em', lineHeight: 1.1,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{tt.courseShort}</div>
          <div style={{ fontSize: 11, color: B_PAL.mute, marginTop: 3, letterSpacing: 0.3 }}>
            {tt.weekdayLong}, {tt.dateNum} {tt.monthLong} · {tt.time}
          </div>
        </div>
        <div style={{ color: B_PAL.mute }}>
          <Icon name="users" size={20} stroke={1.4}/>
        </div>
      </div>

      <div style={{ flex: 1, padding: '20px 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ textAlign: 'center' }}>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: 11,
            letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: B_PAL.mute,
            padding: '4px 12px', background: B_PAL.bgRaised, borderRadius: 999,
          }}>Miércoles · 19:42</span>
        </div>

        {msgs.map((m, i) => {
          const isMe = m.isMe;
          const showAvatar = !isMe && (i === 0 || msgs[i - 1].from !== m.from);
          return (
            <div key={i} style={{
              display: 'flex', gap: 10,
              flexDirection: isMe ? 'row-reverse' : 'row',
              alignItems: 'flex-end',
            }}>
              {!isMe && (
                <div style={{ width: 30, flexShrink: 0 }}>
                  {showAvatar && <B_Avatar player={{ initial: m.name[0], host: m.from === 'carlos' }} size={30}/>}
                </div>
              )}
              <div style={{ maxWidth: '76%' }}>
                {showAvatar && !isMe && (
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: 11,
                    letterSpacing: 0.14 + 'em', textTransform: 'uppercase',
                    color: B_PAL.sage, marginBottom: 4, paddingLeft: 2,
                  }}>{m.name}</div>
                )}
                <div style={{
                  background: isMe ? B_PAL.cream : B_PAL.bgRaised,
                  color: isMe ? B_PAL.forest : B_PAL.ink,
                  border: isMe ? 'none' : `1px solid ${B_PAL.line}`,
                  borderRadius: isMe ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  padding: '10px 14px', fontSize: 14, lineHeight: 1.4,
                  letterSpacing: 0.05,
                }}>{m.text}</div>
                <div style={{
                  fontSize: 10.5, color: B_PAL.mute,
                  marginTop: 4, textAlign: isMe ? 'right' : 'left',
                  letterSpacing: 0.3, paddingLeft: isMe ? 0 : 2, paddingRight: isMe ? 2 : 0,
                }}>{m.time}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        padding: '12px 16px 30px',
        borderTop: `1px solid ${B_PAL.lineSoft}`, background: B_PAL.bgDeep,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 999, border: `1px solid ${B_PAL.line}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: B_PAL.mute,
        }}>
          <Icon name="plus-thin" size={18} stroke={1.5}/>
        </div>
        <div style={{
          flex: 1, padding: '10px 16px', borderRadius: 999,
          background: B_PAL.bgRaised, color: B_PAL.mute, fontSize: 13,
          border: `1px solid ${B_PAL.line}`,
        }}>Escribe un mensaje…</div>
        <div style={{
          width: 38, height: 38, borderRadius: 999, background: B_PAL.cream, color: B_PAL.forest,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="send" size={16} stroke={1.5}/>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { B_Discover, B_Detail, B_ChatList, B_ChatThread });
