// Forest Club — Discover, Filter sheet, Detail.

function FC_TeeTimeCard({ tt, onClick }) {
  const app = useApp();
  const acc = useAccent();
  const tw = useTw();
  const joined = app.joinedIds.has(tt.id);
  const slotsLeft = tt.capacity - tt.players.length - (joined ? 1 : 0);
  const fits = app.profile.hcp >= tt.hcpMin && app.profile.hcp <= tt.hcpMax;
  const pad = tw.density === 'compact' ? '12px 14px' : '14px 18px';

  return (
    <button onClick={onClick} style={{
      background: FC_BASE_PAL.card, border: `1px solid ${FC_BASE_PAL.line}`,
      borderRadius: 10, overflow: 'hidden',
      textAlign: 'left', display: 'block', width: '100%',
    }}>
      {/* Header strip: date + time + slots */}
      <div style={{
        padding: pad,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: `1px solid ${FC_BASE_PAL.lineSoft}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 11,
            letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: FC_BASE_PAL.mute,
          }}>{tt.dayLabel} {tt.dateNum} {tt.monthLabel.slice(0, 3)}</div>
          <div style={{ width: 3, height: 3, borderRadius: 999, background: FC_BASE_PAL.mute }}/>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 22,
            letterSpacing: '-0.02em', color: FC_BASE_PAL.cream,
          }}>{tt.time}</div>
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 11,
          letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: FC_BASE_PAL.sage,
        }}>{tt.players.length + (joined ? 1 : 0)}/{tt.capacity}</div>
      </div>

      <div style={{ padding: tw.density === 'compact' ? '12px 14px 10px' : '16px 18px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 6 }}>
          <h3 style={{
            flex: 1, fontFamily: 'var(--font-display)', fontWeight: 400,
            fontSize: 21, lineHeight: 1.1, letterSpacing: '-0.015em',
            margin: 0, color: FC_BASE_PAL.cream, textWrap: 'balance',
          }}>{tt.course}</h3>
          {fits && !joined && (
            <span style={{
              padding: '3px 8px', borderRadius: 999,
              border: `1px solid ${acc.color}`, color: acc.color,
              fontSize: 10, fontWeight: 600, letterSpacing: 0.12 + 'em',
              textTransform: 'uppercase', whiteSpace: 'nowrap', flexShrink: 0,
              marginTop: 4,
            }}>Te encaja</span>
          )}
          {joined && (
            <span style={{
              padding: '3px 8px', borderRadius: 999,
              background: acc.color, color: acc.on,
              fontSize: 10, fontWeight: 700, letterSpacing: 0.12 + 'em',
              textTransform: 'uppercase', whiteSpace: 'nowrap', flexShrink: 0,
              marginTop: 4,
            }}>Apuntado</span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: FC_BASE_PAL.mute, fontSize: 12 }}>
          <Icon name="pin" size={11} stroke={1.4}/>
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {tt.locationShort} · {tt.distanceKm} km
          </span>
        </div>
      </div>

      <div style={{ padding: tw.density === 'compact' ? '0 14px 10px' : '0 18px 14px', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <FC_Chip icon="flag">{tt.holes} hoyos</FC_Chip>
        <FC_Chip icon={tt.transport === 'Buggy' ? 'cart' : 'walk'}>{tt.transport}</FC_Chip>
        <FC_Chip>Hcp {tt.hcpMin}–{tt.hcpMax}</FC_Chip>
      </div>

      <div style={{
        padding: pad, borderTop: `1px solid ${FC_BASE_PAL.lineSoft}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {Array.from({ length: tt.capacity }).map((_, i) => {
            const p = tt.players[i] || (joined && i === tt.players.length ? { initial: app.profile.initial } : null);
            return (
              <div key={i} style={{
                marginLeft: i === 0 ? 0 : -6,
                border: `2px solid ${FC_BASE_PAL.card}`, borderRadius: 999,
              }}>
                <FC_Avatar player={p} empty={!p} size={26}/>
              </div>
            );
          })}
          <div style={{ fontSize: 11, color: FC_BASE_PAL.mute, marginLeft: 10, letterSpacing: 0.4 }}>
            {slotsLeft === 0 ? 'Completa' : `${slotsLeft} libre${slotsLeft === 1 ? '' : 's'}`}
          </div>
        </div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          fontFamily: 'var(--font-display)', fontSize: 13,
          letterSpacing: 0.1 + 'em', textTransform: 'uppercase', color: FC_BASE_PAL.cream,
        }}>
          {joined ? 'Ver detalle' : 'Únete'}
          <Icon name="arrow-right" size={13} stroke={1.5}/>
        </div>
      </div>
    </button>
  );
}

// ─── Discover ───────────────────────────────────────────────
function FC_Discover() {
  const app = useApp();
  const tw = useTw();
  return (
    <>
      <FC_Header
        eyebrow="GolfMatch Madrid"
        title="Descubre"
        caption={`Hándicap ${app.profile.hcp} · ${TEE_TIMES.length} salidas en tu rango`}
        right={<>
          <FC_IconBtn icon="filter" onClick={() => app.setFilterOpen(true)}/>
          <FC_IconBtn icon="bell" badge/>
        </>}
      />
      <div style={{
        padding: '18px 18px 24px',
        display: 'flex', flexDirection: 'column',
        gap: tw.density === 'compact' ? 10 : 14,
      }}>
        {TEE_TIMES.map((tt) => (
          <FC_TeeTimeCard key={tt.id} tt={tt} onClick={() => {
            app.setSelectedTtId(tt.id);
            app.push('detail');
          }}/>
        ))}
      </div>
      {app.filterOpen && <FC_FilterSheet/>}
    </>
  );
}

// ─── Filter sheet (bottom sheet) ────────────────────────────
function FC_FilterSheet() {
  const app = useApp();
  const acc = useAccent();
  const [holes, setHoles] = React.useState('any');
  const [transport, setTransport] = React.useState('any');
  const [date, setDate] = React.useState('semana');
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 80, display: 'flex', flexDirection: 'column',
    }}>
      <div onClick={() => app.setFilterOpen(false)} style={{
        flex: 1, background: 'rgba(0,0,0,0.55)',
      }}/>
      <div style={{
        background: FC_BASE_PAL.bgRaised, borderTopLeftRadius: 22, borderTopRightRadius: 22,
        padding: '14px 24px 30px', borderTop: `1px solid ${FC_BASE_PAL.line}`,
        boxShadow: '0 -30px 60px -20px rgba(0,0,0,0.6)',
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 999, background: FC_BASE_PAL.line, margin: '0 auto 18px' }}/>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
          <FC_Eyebrow color={FC_BASE_PAL.sage}>Filtros</FC_Eyebrow>
          <button onClick={() => { setHoles('any'); setTransport('any'); setDate('semana'); }} style={{
            fontFamily: 'var(--font-sans)', fontSize: 12, color: FC_BASE_PAL.mute,
            letterSpacing: 0.1 + 'em', textTransform: 'uppercase',
          }}>Restablecer</button>
        </div>

        <FC_FilterGroup label="Cuándo">
          <FC_Seg value={date} onChange={setDate} opts={[
            { v: 'hoy', l: 'Hoy' }, { v: 'manana', l: 'Mañana' }, { v: 'semana', l: 'Esta semana' },
          ]}/>
        </FC_FilterGroup>

        <FC_FilterGroup label="Hoyos">
          <FC_Seg value={holes} onChange={setHoles} opts={[
            { v: 'any', l: 'Cualquiera' }, { v: '9', l: '9 hoyos' }, { v: '18', l: '18 hoyos' },
          ]}/>
        </FC_FilterGroup>

        <FC_FilterGroup label="Desplazamiento">
          <FC_Seg value={transport} onChange={setTransport} opts={[
            { v: 'any', l: 'Cualquiera' }, { v: 'walk', l: 'Caminando' }, { v: 'buggy', l: 'Buggy' },
          ]}/>
        </FC_FilterGroup>

        <FC_FilterGroup label="Hándicap">
          <div style={{
            background: FC_BASE_PAL.bgInput, borderRadius: 10, padding: '14px 16px',
            border: `1px solid ${FC_BASE_PAL.line}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, color: FC_BASE_PAL.mute, fontSize: 12 }}>
              <span>Tu hándicap · 28</span><span>Rango ±10</span>
            </div>
            <div style={{ position: 'relative', height: 6, background: FC_BASE_PAL.line, borderRadius: 999 }}>
              <div style={{
                position: 'absolute', left: '36%', right: '20%', top: 0, bottom: 0,
                background: acc.color, borderRadius: 999,
              }}/>
              <div style={{ position: 'absolute', left: '36%', top: -5, width: 16, height: 16, borderRadius: 999, background: FC_BASE_PAL.cream, transform: 'translateX(-50%)' }}/>
              <div style={{ position: 'absolute', left: '80%', top: -5, width: 16, height: 16, borderRadius: 999, background: FC_BASE_PAL.cream, transform: 'translateX(-50%)' }}/>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: 'var(--font-display)', color: FC_BASE_PAL.cream, fontSize: 20, letterSpacing: '-0.02em' }}>
              <span>18</span><span>40</span>
            </div>
          </div>
        </FC_FilterGroup>

        <div style={{ marginTop: 20 }}>
          <FC_Primary full onClick={() => app.setFilterOpen(false)}>Mostrar 3 salidas</FC_Primary>
        </div>
      </div>
    </div>
  );
}

function FC_FilterGroup({ label, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 11,
        letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: FC_BASE_PAL.mute,
        marginBottom: 8,
      }}>{label}</div>
      {children}
    </div>
  );
}

function FC_Seg({ value, onChange, opts }) {
  return (
    <div style={{
      display: 'flex', background: FC_BASE_PAL.bgInput,
      borderRadius: 999, padding: 4, border: `1px solid ${FC_BASE_PAL.line}`,
    }}>
      {opts.map((o) => {
        const on = o.v === value;
        return (
          <button key={o.v} onClick={() => onChange(o.v)} style={{
            flex: 1, padding: '8px 10px', borderRadius: 999,
            background: on ? FC_BASE_PAL.cream : 'transparent',
            color: on ? FC_BASE_PAL.forest : FC_BASE_PAL.mute,
            fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: on ? 600 : 500,
            transition: 'background 180ms var(--ease-out)',
          }}>{o.l}</button>
        );
      })}
    </div>
  );
}

// ─── Detail ─────────────────────────────────────────────────
function FC_Detail() {
  const app = useApp();
  const acc = useAccent();
  const tt = TEE_TIMES.find((t) => t.id === app.selectedTtId) || TEE_TIMES[0];
  const joined = app.joinedIds.has(tt.id);
  const isHost = false; // not host in this prototype

  // Visible players includes "me" if joined.
  const myPlayer = joined ? { id: 'me', initial: app.profile.initial, name: app.profile.name, hcp: app.profile.hcp } : null;
  const players = [...tt.players, ...(myPlayer ? [myPlayer] : [])];

  return (
    <>
      <FC_TopBar label="Detalle de salida" onBack={() => app.pop()}/>

      {/* Hero: huge time + course title */}
      <div style={{ padding: '24px 24px 4px' }}>
        <FC_Eyebrow>{tt.weekdayLong}, {tt.dateNum} de {tt.monthLong}</FC_Eyebrow>
        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 92, lineHeight: 0.86,
          letterSpacing: '-0.035em', color: FC_BASE_PAL.cream, margin: '14px 0 4px',
        }}>{tt.time}</div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 26, lineHeight: 1.05,
          letterSpacing: '-0.015em', color: FC_BASE_PAL.cream, margin: '12px 0 8px',
          textWrap: 'balance',
        }}>{tt.course}</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: FC_BASE_PAL.mute, fontSize: 13 }}>
          <Icon name="pin" size={12} stroke={1.4}/>
          <span>{tt.location}</span>
        </div>
      </div>

      <div style={{ padding: '18px 24px 6px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <FC_Chip icon="flag">{tt.holes} hoyos</FC_Chip>
        <FC_Chip icon={tt.transport === 'Buggy' ? 'cart' : 'walk'}>{tt.transport}</FC_Chip>
        <FC_Chip>Hcp {tt.hcpMin}–{tt.hcpMax}</FC_Chip>
        <FC_Chip sage>{players.length}/{tt.capacity} jugadores</FC_Chip>
      </div>

      <div style={{ padding: '20px 24px 6px' }}>
        <FC_Eyebrow>Del anfitrión</FC_Eyebrow>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 19, lineHeight: 1.3,
          fontStyle: 'italic', color: FC_BASE_PAL.ink, letterSpacing: '-0.005em',
          marginTop: 10,
        }}>"{tt.notes}"</div>
      </div>

      <div style={{ padding: '22px 24px 6px' }}>
        <FC_Eyebrow style={{ marginBottom: 12, display: 'inline-flex' }}>
          Jugadores · {players.length}/{tt.capacity}
        </FC_Eyebrow>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 8 }}>
          {Array.from({ length: tt.capacity }).map((_, i) => {
            const p = players[i];
            if (!p) return (
              <div key={i} style={{
                border: `1px dashed ${FC_BASE_PAL.line}`, borderRadius: 10,
                padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
                color: FC_BASE_PAL.mute,
              }}>
                <Icon name="users" size={16} stroke={1.4}/>
                <div style={{ fontSize: 13 }}>Plaza libre</div>
              </div>
            );
            const isMe = p.id === 'me';
            return (
              <div key={i} style={{
                background: FC_BASE_PAL.bgRaised, border: `1px solid ${isMe ? acc.color : FC_BASE_PAL.line}`,
                borderRadius: 10, padding: '12px 14px',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <FC_Avatar player={p} size={34} host={p.host}/>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: 14, lineHeight: 1.1,
                    color: FC_BASE_PAL.cream, letterSpacing: '-0.005em',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>{isMe ? 'Tú' : p.name}</div>
                  <div style={{ fontSize: 11, color: FC_BASE_PAL.mute, marginTop: 2, letterSpacing: 0.3 }}>
                    Hcp {p.hcp}{p.host ? ' · Anfitrión' : ''}{isMe ? ' · Apuntado' : ''}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ padding: '24px 24px 30px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {!joined ? (
          <FC_Primary full onClick={() => app.join(tt.id)}>
            Unirme a la salida
          </FC_Primary>
        ) : (
          <>
            <FC_Primary full onClick={() => {
              app.setSelectedThreadId(tt.id);
              app.push('chats-thread');
            }}>
              <Icon name="chat" size={14} stroke={1.6}/> Abrir chat del grupo
            </FC_Primary>
            <FC_Ghost full danger onClick={() => app.leave(tt.id)}>Salir de esta salida</FC_Ghost>
          </>
        )}
      </div>
    </>
  );
}

Object.assign(window, { FC_TeeTimeCard, FC_Discover, FC_FilterSheet, FC_Detail });
