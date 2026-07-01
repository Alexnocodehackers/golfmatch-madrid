// Direction C — Sage Daylight
// Sage background; cream cards rise off it like field stones on a fairway.
// Wider, more magazine-pacing; subtle warm photography in the card head.

const C_PAL = {
  bg: '#A3BFAD',          // signature sage
  bgSoft: '#B8CDBF',
  card: '#FFFDF5',
  cream: '#FFFDF5',
  bone: '#EFE9D8',
  ink: '#1D3D32',         // forest as ink
  inkSoft: '#244C3F',
  mute: '#607467',        // moss
  line: 'rgba(29,61,50,0.14)',
  lineSoft: 'rgba(29,61,50,0.08)',
  forest: '#1D3D32',
  clay: '#D65D4A',
  sage: '#A3BFAD',
  sageDeep: '#88AA92',
};

const C_TOP = 54;

// ────────────────────────────────────────────────────────────
function C_Header({ eyebrow, title, caption, right }) {
  return (
    <div style={{
      padding: `${C_TOP + 16}px 24px 20px`, background: C_PAL.bg, position: 'relative',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span className="eyebrow" style={{ color: C_PAL.forest }}>{eyebrow}</span>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 400,
            fontSize: 52, lineHeight: 0.95, letterSpacing: '-0.025em',
            margin: 0, color: C_PAL.forest,
          }}>{title}</h1>
          {caption && <div style={{ fontSize: 13, color: C_PAL.inkSoft, letterSpacing: 0.1 }}>{caption}</div>}
        </div>
        {right && <div style={{ display: 'flex', gap: 10, paddingTop: 4 }}>{right}</div>}
      </div>
    </div>
  );
}

function C_HeaderIcon({ icon }) {
  return (
    <div style={{
      width: 38, height: 38, borderRadius: 999,
      border: `1px solid ${C_PAL.line}`, background: 'transparent',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      color: C_PAL.forest,
    }}>
      <Icon name={icon} size={17} stroke={1.4}/>
    </div>
  );
}

function C_TabBar({ active = 'discover', onFab }) {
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
      background: C_PAL.cream, borderTop: `1px solid ${C_PAL.lineSoft}`,
      paddingTop: 10, paddingBottom: 34,
      display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start',
      zIndex: 5,
      borderRadius: '20px 20px 0 0',
    }}>
      {tabs.map((t) => {
        const isActive = t.id === active;
        if (t.fab) {
          return (
            <div key={t.id} onClick={onFab} style={{
              width: 56, height: 56, borderRadius: 999,
              background: C_PAL.forest, color: C_PAL.cream,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              marginTop: -22,
              boxShadow: '0 10px 22px -8px rgba(29,61,50,0.5)',
            }}>
              <Icon name="plus-thin" size={22} stroke={1.6}/>
            </div>
          );
        }
        return (
          <div key={t.id} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: isActive ? C_PAL.forest : C_PAL.mute, paddingTop: 2,
          }}>
            <Icon name={t.icon} size={20} stroke={isActive ? 1.6 : 1.3}/>
            <div style={{
              fontSize: 10.5, letterSpacing: 0.4,
              fontFamily: 'var(--font-display)',
              textTransform: 'uppercase', fontWeight: isActive ? 700 : 400,
            }}>{t.label}</div>
            {isActive && <div style={{ width: 4, height: 4, borderRadius: 999, background: C_PAL.sageDeep, marginTop: 1 }}/>}
          </div>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function C_Chip({ children, icon }) {
  return (
    <span style={{
      fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 500,
      letterSpacing: 0.3, padding: '5px 10px', borderRadius: 999,
      display: 'inline-flex', alignItems: 'center', gap: 5,
      border: `1px solid ${C_PAL.line}`,
      background: 'rgba(29,61,50,0.04)', color: C_PAL.inkSoft,
      whiteSpace: 'nowrap',
    }}>
      {icon && <Icon name={icon} size={11} stroke={1.6}/>}
      {children}
    </span>
  );
}

function C_Avatar({ player, size = 30, empty }) {
  if (empty) {
    return (
      <div className="av" style={{
        width: size, height: size, background: 'transparent',
        border: `1px dashed ${C_PAL.line}`, color: C_PAL.mute,
      }}>
        <Icon name="users" size={size * 0.5} stroke={1.4}/>
      </div>
    );
  }
  return (
    <div className="av" style={{
      width: size, height: size,
      background: player.host ? C_PAL.forest : C_PAL.sage,
      color: player.host ? C_PAL.cream : C_PAL.forest,
      fontSize: size * 0.42, letterSpacing: 0.5,
    }}>{player.initial}</div>
  );
}

// Subtle warm photo band — we have landscape-warm.jpg in /assets
function C_PhotoBand({ height = 86, idx = 0 }) {
  const imgs = ['assets/landscape-warm.jpg', 'assets/landscape-misty.jpg', 'assets/landscape-warm.jpg'];
  return (
    <div style={{
      height, width: '100%',
      background: `linear-gradient(180deg, rgba(255,253,245,0) 60%, rgba(255,253,245,1) 100%), url(${imgs[idx % imgs.length]}) center/cover`,
      filter: 'sepia(0.05)',
      borderRadius: '12px 12px 0 0',
      position: 'relative',
    }}>
      {/* dashed ellipse ornament */}
      <img src="assets/dashed-ellipse-small.svg" alt="" aria-hidden="true" style={{
        position: 'absolute', right: -14, top: 14, width: 78, opacity: 0.45,
        mixBlendMode: 'overlay',
      }}/>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function C_TeeTimeCard({ tt, idx = 0 }) {
  const slotsLeft = tt.capacity - tt.players.length;
  return (
    <div style={{
      background: C_PAL.card, borderRadius: 12, overflow: 'hidden',
      boxShadow: '0 1px 0 rgba(29,61,50,0.04), 0 14px 30px -20px rgba(29,61,50,0.25)',
    }}>
      <C_PhotoBand idx={idx}/>
      <div style={{ padding: '14px 18px 18px' }}>
        {/* top row: date + slots */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 11,
            letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: C_PAL.mute,
          }}>{tt.dayLabel} {tt.dateNum} {tt.monthLabel.slice(0, 3)} · {tt.time}</div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 13,
            letterSpacing: '-0.02em', color: C_PAL.forest,
          }}>{tt.players.length}/{tt.capacity}</div>
        </div>

        <h3 style={{
          fontFamily: 'var(--font-display)', fontWeight: 400,
          fontSize: 24, lineHeight: 1.05, letterSpacing: '-0.02em',
          margin: 0, color: C_PAL.forest, textWrap: 'balance',
        }}>{tt.course}</h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: C_PAL.mute, fontSize: 12, marginTop: 6 }}>
          <Icon name="pin" size={11} stroke={1.4}/>
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {tt.locationShort} · {tt.distanceKm} km
          </span>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 14 }}>
          <C_Chip icon="flag">{tt.holes} hoyos</C_Chip>
          <C_Chip icon={tt.transport === 'Buggy' ? 'cart' : 'walk'}>{tt.transport}</C_Chip>
          <C_Chip>Hcp {tt.hcpMin}–{tt.hcpMax}</C_Chip>
        </div>

        <div style={{
          marginTop: 16, paddingTop: 14, borderTop: `1px solid ${C_PAL.lineSoft}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {Array.from({ length: tt.capacity }).map((_, i) => {
              const p = tt.players[i];
              return (
                <div key={i} style={{
                  marginLeft: i === 0 ? 0 : -6,
                  border: `2px solid ${C_PAL.card}`, borderRadius: 999,
                }}>
                  <C_Avatar player={p} empty={!p} size={26}/>
                </div>
              );
            })}
            <div style={{ fontSize: 11, color: C_PAL.mute, marginLeft: 10, letterSpacing: 0.3 }}>
              {slotsLeft === 0 ? 'Completa' : `${slotsLeft} libre${slotsLeft === 1 ? '' : 's'}`}
            </div>
          </div>
          <button style={{
            background: C_PAL.forest, color: C_PAL.cream,
            padding: '8px 16px', borderRadius: 999,
            fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600,
            letterSpacing: 0.12 + 'em', textTransform: 'uppercase',
            display: 'inline-flex', alignItems: 'center', gap: 6,
          }}>Únete <Icon name="arrow-right" size={12} stroke={1.6}/></button>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function C_Discover() {
  return (
    <div style={{ background: C_PAL.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <C_Header
        eyebrow="GolfMatch Madrid"
        title="Descubre"
        caption="Hándicap 28 · 3 salidas en tu rango"
        right={<>
          <C_HeaderIcon icon="filter"/>
          <C_HeaderIcon icon="bell"/>
        </>}
      />
      <div style={{ padding: '8px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {TEE_TIMES.slice(0, 3).map((tt, i) => <C_TeeTimeCard key={tt.id} tt={tt} idx={i}/>)}
      </div>
      <div style={{ flex: 1 }}/>
      <C_TabBar active="discover"/>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function C_Detail() {
  const tt = TEE_TIMES[0];
  return (
    <div style={{ background: C_PAL.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        padding: `${C_TOP + 8}px 18px 12px`,
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 999, border: `1px solid ${C_PAL.line}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: C_PAL.forest,
        }}>
          <Icon name="back" size={16} stroke={1.5}/>
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 11,
          letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: C_PAL.inkSoft,
        }}>Detalle de salida</div>
      </div>

      {/* Hero card with photo top */}
      <div style={{ padding: '8px 18px 0' }}>
        <div style={{
          background: C_PAL.card, borderRadius: 12, overflow: 'hidden',
          boxShadow: '0 1px 0 rgba(29,61,50,0.04), 0 14px 30px -20px rgba(29,61,50,0.25)',
        }}>
          <div style={{
            height: 130, width: '100%',
            background: `url(assets/landscape-warm.jpg) center/cover`,
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 60%)',
            }}/>
            <img src="assets/dashed-ellipse-large.svg" alt="" aria-hidden="true" style={{
              position: 'absolute', right: -30, bottom: -20, width: 180, opacity: 0.5,
              mixBlendMode: 'overlay',
            }}/>
            <div style={{
              position: 'absolute', top: 14, left: 16, color: C_PAL.cream,
              fontFamily: 'var(--font-display)', fontSize: 11,
              letterSpacing: 0.16 + 'em', textTransform: 'uppercase',
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ width: 5, height: 5, background: C_PAL.cream, clipPath: 'polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%)' }}/>
              {tt.weekdayLong}, {tt.dateNum} de {tt.monthLong}
            </div>
          </div>

          <div style={{ padding: '18px 22px 20px' }}>
            <div style={{
              display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12,
            }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 56, lineHeight: 0.9,
                letterSpacing: '-0.03em', color: C_PAL.forest,
              }}>{tt.time}</div>
              <div style={{ textAlign: 'right' }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 10.5,
                  letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: C_PAL.mute,
                  marginBottom: 4,
                }}>Cuarteto</div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 28, lineHeight: 0.9,
                  letterSpacing: '-0.02em', color: C_PAL.forest,
                }}>{tt.players.length}<span style={{ color: C_PAL.mute }}>/{tt.capacity}</span></div>
              </div>
            </div>

            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 24, lineHeight: 1.1,
              letterSpacing: '-0.015em', color: C_PAL.forest, margin: '0 0 8px', textWrap: 'balance',
            }}>{tt.course}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: C_PAL.mute, fontSize: 13, marginBottom: 14 }}>
              <Icon name="pin" size={12} stroke={1.4}/>
              <span>{tt.location}</span>
            </div>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <C_Chip icon="flag">{tt.holes} hoyos</C_Chip>
              <C_Chip icon={tt.transport === 'Buggy' ? 'cart' : 'walk'}>{tt.transport}</C_Chip>
              <C_Chip>Hcp {tt.hcpMin}–{tt.hcpMax}</C_Chip>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div style={{ padding: '20px 24px 4px' }}>
        <div className="eyebrow" style={{ color: C_PAL.forest, marginBottom: 8 }}>Del anfitrión</div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1.3,
          fontStyle: 'italic', color: C_PAL.inkSoft, letterSpacing: '-0.005em',
        }}>"{tt.notes}"</div>
      </div>

      {/* Players grid */}
      <div style={{ padding: '20px 24px 8px' }}>
        <div className="eyebrow" style={{ color: C_PAL.forest, marginBottom: 12 }}>
          Jugadores · {tt.players.length}/{tt.capacity}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {Array.from({ length: tt.capacity }).map((_, i) => {
            const p = tt.players[i];
            if (!p) return (
              <div key={i} style={{
                border: `1px dashed ${C_PAL.line}`, borderRadius: 10,
                padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
                color: C_PAL.mute, background: 'rgba(255,253,245,0.3)',
              }}>
                <Icon name="users" size={16} stroke={1.4}/>
                <div style={{ fontSize: 13 }}>Plaza libre</div>
              </div>
            );
            return (
              <div key={i} style={{
                background: C_PAL.cream, borderRadius: 10,
                padding: '12px 14px',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <C_Avatar player={p} size={34}/>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: 14, lineHeight: 1.1,
                    color: C_PAL.forest, letterSpacing: '-0.005em',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: C_PAL.mute, marginTop: 2, letterSpacing: 0.3 }}>
                    Hcp {p.hcp}{p.host ? ' · Anfitrión' : ''}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTAs */}
      <div style={{ padding: '22px 24px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button style={{
          background: C_PAL.forest, color: C_PAL.cream,
          fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600,
          letterSpacing: 0.14 + 'em', textTransform: 'uppercase',
          padding: '16px 20px', borderRadius: 999,
        }}>Abrir chat del grupo</button>
        <button style={{
          color: C_PAL.forest, fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 500,
          letterSpacing: 0.12 + 'em', textTransform: 'uppercase', padding: '12px 20px',
        }}>Salir de esta salida</button>
      </div>

      <div style={{ flex: 1 }}/>
      <C_TabBar active="discover"/>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function C_ChatList() {
  const items = [
    { tt: TEE_TIMES[0], preview: 'Carlos: Dos buggies a mi nombre…', time: 'Ahora', unread: 2 },
    { tt: TEE_TIMES[3], preview: 'Pablo: ¿Confirmamos desayuno a las 8?', time: 'Ayer', unread: 0 },
    { tt: TEE_TIMES[2], preview: 'Tú: Me apunto al 9 hoyos', time: 'Mié', unread: 0 },
  ];
  return (
    <div style={{ background: C_PAL.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <C_Header eyebrow="Conversaciones" title="Chats" caption="Salidas activas · 3 grupos"/>
      <div style={{ padding: '8px 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map(({ tt, preview, time, unread }) => (
          <div key={tt.id} style={{
            background: C_PAL.cream, borderRadius: 12,
            padding: '14px 16px',
            display: 'flex', gap: 14, alignItems: 'flex-start',
            boxShadow: '0 1px 0 rgba(29,61,50,0.04), 0 10px 24px -20px rgba(29,61,50,0.2)',
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 10,
              background: C_PAL.sage, color: C_PAL.forest,
              display: 'inline-flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 9,
                letterSpacing: 0.14 + 'em', textTransform: 'uppercase', opacity: 0.7, lineHeight: 1,
              }}>{tt.dayLabel}</div>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 19, letterSpacing: '-0.02em', lineHeight: 1.05,
              }}>{tt.dateNum}</div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 16,
                  letterSpacing: '-0.01em', color: C_PAL.forest, lineHeight: 1.1,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>{tt.courseShort}</div>
                <div style={{ fontSize: 11, color: C_PAL.mute, letterSpacing: 0.4, flexShrink: 0 }}>{time}</div>
              </div>
              <div style={{
                fontSize: 12.5, color: C_PAL.mute, marginTop: 4,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>{preview}</div>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 10.5,
                  letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: C_PAL.inkSoft,
                }}>{tt.time}</div>
                {unread > 0 && (
                  <div style={{
                    minWidth: 20, height: 20, borderRadius: 999, padding: '0 6px',
                    background: C_PAL.forest, color: C_PAL.cream,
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
      <C_TabBar active="chat"/>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function C_ChatThread() {
  const tt = TEE_TIMES[0];
  const msgs = CHAT_THREADS[tt.id];
  return (
    <div style={{ background: C_PAL.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        padding: `${C_TOP + 8}px 16px 12px`,
        background: C_PAL.bg,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 999, border: `1px solid ${C_PAL.line}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: C_PAL.forest,
        }}>
          <Icon name="back" size={16} stroke={1.5}/>
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: 10, background: C_PAL.cream, color: C_PAL.forest,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)', fontSize: 17, letterSpacing: '-0.02em',
        }}>{tt.dateNum}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 16, color: C_PAL.forest,
            letterSpacing: '-0.01em', lineHeight: 1.1,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{tt.courseShort}</div>
          <div style={{ fontSize: 11, color: C_PAL.inkSoft, marginTop: 3, letterSpacing: 0.3 }}>
            {tt.weekdayLong}, {tt.dateNum} {tt.monthLong} · {tt.time}
          </div>
        </div>
        <div style={{ color: C_PAL.forest }}>
          <Icon name="users" size={20} stroke={1.4}/>
        </div>
      </div>

      <div style={{ flex: 1, padding: '8px 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ textAlign: 'center' }}>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: 11,
            letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: C_PAL.inkSoft,
            padding: '4px 12px', background: 'rgba(255,253,245,0.4)', borderRadius: 999,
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
                  {showAvatar && <C_Avatar player={{ initial: m.name[0], host: m.from === 'carlos' }} size={30}/>}
                </div>
              )}
              <div style={{ maxWidth: '76%' }}>
                {showAvatar && !isMe && (
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: 11,
                    letterSpacing: 0.14 + 'em', textTransform: 'uppercase',
                    color: C_PAL.forest, marginBottom: 4, paddingLeft: 2,
                  }}>{m.name}</div>
                )}
                <div style={{
                  background: isMe ? C_PAL.forest : C_PAL.cream,
                  color: isMe ? C_PAL.cream : C_PAL.forest,
                  borderRadius: isMe ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  padding: '10px 14px', fontSize: 14, lineHeight: 1.4,
                  letterSpacing: 0.05,
                  boxShadow: isMe ? 'none' : '0 1px 0 rgba(29,61,50,0.04)',
                }}>{m.text}</div>
                <div style={{
                  fontSize: 10.5, color: C_PAL.inkSoft, opacity: 0.7,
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
        background: C_PAL.cream,
        borderRadius: '20px 20px 0 0',
        display: 'flex', alignItems: 'center', gap: 10,
        boxShadow: '0 -10px 30px -20px rgba(29,61,50,0.25)',
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 999, border: `1px solid ${C_PAL.line}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: C_PAL.mute,
        }}>
          <Icon name="plus-thin" size={18} stroke={1.5}/>
        </div>
        <div style={{
          flex: 1, padding: '10px 16px', borderRadius: 999,
          background: 'rgba(29,61,50,0.05)', color: C_PAL.mute, fontSize: 13,
        }}>Escribe un mensaje…</div>
        <div style={{
          width: 38, height: 38, borderRadius: 999, background: C_PAL.forest, color: C_PAL.cream,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="send" size={16} stroke={1.5}/>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { C_Discover, C_Detail, C_ChatList, C_ChatThread });
