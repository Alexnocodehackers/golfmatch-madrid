// Forest Club — Crear, Mis salidas, Perfil.

// Reusable form field — label above an underlined input row.
function FC_Field({ label, children, hint }) {
  return (
    <div style={{ borderBottom: `1px solid ${FC_BASE_PAL.lineSoft}`, padding: '14px 0' }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 10.5,
        letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: FC_BASE_PAL.mute,
        marginBottom: 6,
      }}>{label}</div>
      {children}
      {hint && <div style={{ fontSize: 11.5, color: FC_BASE_PAL.muteDeep, marginTop: 6 }}>{hint}</div>}
    </div>
  );
}

function FC_Value({ children, placeholder }) {
  return (
    <div style={{
      fontFamily: 'var(--font-display)', fontSize: 19, letterSpacing: '-0.01em',
      color: children ? FC_BASE_PAL.cream : FC_BASE_PAL.muteDeep,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>{children || placeholder}</div>
  );
}

// ─── Crear ──────────────────────────────────────────────────
function FC_Create() {
  const app = useApp();
  const acc = useAccent();
  const [course, setCourse] = React.useState('Club de Campo Villa de Madrid');
  const [date, setDate] = React.useState('Sábado, 6 jun');
  const [time, setTime] = React.useState('09:00');
  const [holes, setHoles] = React.useState('18');
  const [transport, setTransport] = React.useState('walk');
  const [notes, setNotes] = React.useState('');
  const [range, setRange] = React.useState([18, 38]);

  return (
    <>
      <FC_TopBar label="Nueva salida" onBack={() => app.setTab('discover')}/>

      <div style={{ padding: '20px 24px 12px' }}>
        <FC_Eyebrow>Crea una salida</FC_Eyebrow>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 38, lineHeight: 0.95,
          letterSpacing: '-0.02em', margin: '12px 0 6px', color: FC_BASE_PAL.cream,
        }}>Encuentra tu cuarteto</h1>
        <div style={{ fontSize: 13, color: FC_BASE_PAL.mute }}>
          Reserva tú la salida en el club; aquí solo coordinas con quién juegas.
        </div>
      </div>

      <div style={{ padding: '8px 24px 18px' }}>
        <FC_Field label="Campo">
          <FC_Value>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{course}</span>
            <Icon name="arrow-right" size={14} stroke={1.4} style={{ color: FC_BASE_PAL.mute, transform: 'rotate(90deg)' }}/>
          </FC_Value>
        </FC_Field>

        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18 }}>
          <FC_Field label="Fecha"><FC_Value>{date}</FC_Value></FC_Field>
          <FC_Field label="Hora"><FC_Value>{time}</FC_Value></FC_Field>
        </div>

        <FC_Field label="Hoyos">
          <div style={{ marginTop: 6 }}>
            <FC_Seg value={holes} onChange={setHoles} opts={[
              { v: '9', l: '9 hoyos' }, { v: '18', l: '18 hoyos' },
            ]}/>
          </div>
        </FC_Field>

        <FC_Field label="Desplazamiento">
          <div style={{ marginTop: 6 }}>
            <FC_Seg value={transport} onChange={setTransport} opts={[
              { v: 'walk', l: 'Caminando' }, { v: 'buggy', l: 'Buggy' },
            ]}/>
          </div>
        </FC_Field>

        <FC_Field label="Hándicap aceptado" hint={`Por defecto ±10 alrededor del tuyo (${app.profile.hcp}). Solo verán esta salida quienes encajen.`}>
          <div style={{
            marginTop: 8, background: FC_BASE_PAL.bgInput, borderRadius: 10,
            padding: '14px 16px', border: `1px solid ${FC_BASE_PAL.line}`,
          }}>
            <div style={{ position: 'relative', height: 6, background: FC_BASE_PAL.line, borderRadius: 999 }}>
              <div style={{
                position: 'absolute', left: '36%', right: '20%', top: 0, bottom: 0,
                background: acc.color, borderRadius: 999,
              }}/>
              <div style={{ position: 'absolute', left: '36%', top: -5, width: 16, height: 16, borderRadius: 999, background: FC_BASE_PAL.cream, transform: 'translateX(-50%)' }}/>
              <div style={{ position: 'absolute', left: '80%', top: -5, width: 16, height: 16, borderRadius: 999, background: FC_BASE_PAL.cream, transform: 'translateX(-50%)' }}/>
            </div>
            <div style={{
              display: 'flex', justifyContent: 'space-between', marginTop: 12,
              fontFamily: 'var(--font-display)', color: FC_BASE_PAL.cream, fontSize: 22, letterSpacing: '-0.02em',
            }}>
              <span>{range[0]}</span><span>{range[1]}</span>
            </div>
          </div>
        </FC_Field>

        <FC_Field label="Notas para el grupo">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="P. ej. ‘ronda tranquila, sin prisa’"
            style={{
              width: '100%', marginTop: 8, background: FC_BASE_PAL.bgInput,
              border: `1px solid ${FC_BASE_PAL.line}`, borderRadius: 10,
              color: FC_BASE_PAL.cream, fontFamily: 'var(--font-sans)',
              fontSize: 14, padding: '12px 14px', minHeight: 80, resize: 'none',
              outline: 'none',
            }}
          />
        </FC_Field>
      </div>

      <div style={{ padding: '16px 24px 30px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <FC_Primary full onClick={() => app.setTab('discover')}>Publicar salida</FC_Primary>
        <FC_Ghost full onClick={() => app.setTab('discover')}>Cancelar</FC_Ghost>
      </div>
    </>
  );
}

// ─── Mis salidas ─────────────────────────────────────────────
function FC_Mis() {
  const app = useApp();
  const acc = useAccent();
  const proximas = TEE_TIMES.filter((t) => app.joinedIds.has(t.id) || (t.players[0] && t.players[0].id === 'me'));
  // Demo: surface joined + a synthetic "hosted" entry
  const hosted = TEE_TIMES.slice(0, 0);

  // Past rounds (fabricated)
  const pasadas = [
    { dayLabel: 'SÁB', dateNum: '17', monthLabel: 'MAYO', monthLong: 'mayo', weekdayLong: 'sábado', time: '08:30', courseShort: 'La Herrería', holes: 18, role: 'Apuntado' },
    { dayLabel: 'JUE', dateNum: '08', monthLabel: 'MAYO', monthLong: 'mayo', weekdayLong: 'jueves', time: '17:30', courseShort: 'CN Golf', holes: 9, role: 'Apuntado' },
    { dayLabel: 'DOM', dateNum: '27', monthLabel: 'ABRIL', monthLong: 'abril', weekdayLong: 'domingo', time: '09:00', courseShort: 'Club de Campo', holes: 18, role: 'Apuntado' },
  ];

  return (
    <>
      <FC_Header
        eyebrow="Tu agenda"
        title="Mis salidas"
        caption={`${proximas.length} próximas · ${pasadas.length} jugadas`}
      />

      {/* Tab segmented */}
      <div style={{ padding: '16px 24px 6px' }}>
        <FC_Seg value={app.misTab} onChange={app.setMisTab} opts={[
          { v: 'proximas', l: 'Próximas' }, { v: 'pasadas', l: 'Jugadas' },
        ]}/>
      </div>

      {app.misTab === 'proximas' ? (
        <div style={{ padding: '12px 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {proximas.length === 0 ? (
            <FC_Empty
              eyebrow="Tu próximo cuarteto"
              line="Aún no tienes salidas próximas."
              cta="Descubrir salidas"
              onCta={() => app.setTab('discover')}
            />
          ) : proximas.map((tt) => (
            <FC_MyCard key={tt.id} tt={tt} role="Apuntado" onClick={() => { app.setSelectedTtId(tt.id); app.push('detail'); }}/>
          ))}

          <div style={{ marginTop: 16, padding: '18px 18px', borderRadius: 12, border: `1px dashed ${FC_BASE_PAL.line}`, color: FC_BASE_PAL.mute, textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: FC_BASE_PAL.cream, marginBottom: 4 }}>¿Tienes una salida reservada?</div>
            <div style={{ fontSize: 12.5, marginBottom: 12 }}>Publícala y deja que la comunidad complete tu cuarteto.</div>
            <FC_Primary onClick={() => app.setTab('create')}>
              <Icon name="plus-thin" size={14} stroke={1.6}/> Crear una salida
            </FC_Primary>
          </div>
        </div>
      ) : (
        <div style={{ padding: '12px 18px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {pasadas.map((p, i) => (
            <div key={i} style={{
              padding: '14px 16px', background: FC_BASE_PAL.bgRaised,
              border: `1px solid ${FC_BASE_PAL.lineSoft}`, borderRadius: 10,
              display: 'flex', gap: 14, alignItems: 'center', opacity: 0.92,
            }}>
              <div style={{
                width: 50, height: 50, borderRadius: 10, background: FC_BASE_PAL.bgDeep,
                border: `1px solid ${FC_BASE_PAL.lineSoft}`, color: FC_BASE_PAL.mute,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 9,
                  letterSpacing: 0.14 + 'em', textTransform: 'uppercase', lineHeight: 1,
                }}>{p.dayLabel}</div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 20, letterSpacing: '-0.02em', lineHeight: 1.1,
                }}>{p.dateNum}</div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 17, color: FC_BASE_PAL.cream, letterSpacing: '-0.01em',
                }}>{p.courseShort}</div>
                <div style={{ fontSize: 12, color: FC_BASE_PAL.mute, marginTop: 2 }}>
                  {p.weekdayLong}, {p.dateNum} {p.monthLong} · {p.time} · {p.holes} hoyos
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function FC_MyCard({ tt, role, onClick }) {
  const acc = useAccent();
  return (
    <button onClick={onClick} style={{
      background: FC_BASE_PAL.card, border: `1px solid ${FC_BASE_PAL.line}`,
      borderRadius: 10, padding: '14px 16px',
      display: 'flex', gap: 14, alignItems: 'center', textAlign: 'left', width: '100%',
    }}>
      <div style={{
        width: 50, height: 50, borderRadius: 10, background: FC_BASE_PAL.bgDeep,
        border: `1px solid ${FC_BASE_PAL.line}`, color: FC_BASE_PAL.cream,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 9,
          letterSpacing: 0.14 + 'em', textTransform: 'uppercase', color: FC_BASE_PAL.mute, lineHeight: 1,
        }}>{tt.dayLabel}</div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 20, letterSpacing: '-0.02em', lineHeight: 1.1,
        }}>{tt.dateNum}</div>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 17, color: FC_BASE_PAL.cream,
            letterSpacing: '-0.01em',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{tt.courseShort}</div>
          <div style={{
            fontSize: 10.5, color: acc.color, letterSpacing: 0.16 + 'em',
            textTransform: 'uppercase', fontWeight: 700, flexShrink: 0,
          }}>{role}</div>
        </div>
        <div style={{ fontSize: 12, color: FC_BASE_PAL.mute, marginTop: 3 }}>
          {tt.weekdayLong}, {tt.dateNum} {tt.monthLong} · {tt.time}
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
          <FC_Chip icon="flag">{tt.holes} hoyos</FC_Chip>
          <FC_Chip icon={tt.transport === 'Buggy' ? 'cart' : 'walk'}>{tt.transport}</FC_Chip>
        </div>
      </div>
    </button>
  );
}

function FC_Empty({ eyebrow, line, cta, onCta }) {
  return (
    <div style={{
      padding: '32px 22px', borderRadius: 12,
      background: FC_BASE_PAL.bgRaised, border: `1px solid ${FC_BASE_PAL.lineSoft}`,
      textAlign: 'center',
    }}>
      <FC_Eyebrow>{eyebrow}</FC_Eyebrow>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 22, color: FC_BASE_PAL.cream,
        margin: '14px 0 18px', lineHeight: 1.2, letterSpacing: '-0.01em',
      }}>{line}</div>
      <FC_Primary onClick={onCta}>{cta}</FC_Primary>
    </div>
  );
}

// ─── Perfil ─────────────────────────────────────────────────
function FC_Profile() {
  const app = useApp();
  const acc = useAccent();
  const p = app.profile;
  return (
    <>
      <FC_Header
        eyebrow="Tu perfil"
        title="Perfil"
        right={<FC_IconBtn icon="filter" onClick={() => {}}/>}
      />

      {/* Hero block: avatar + name + handicap */}
      <div style={{ padding: '20px 24px 14px', display: 'flex', gap: 18, alignItems: 'center' }}>
        <div className="av" style={{
          width: 78, height: 78, borderRadius: 999,
          background: FC_BASE_PAL.cream, color: FC_BASE_PAL.forest,
          fontFamily: 'var(--font-display)', fontSize: 32, letterSpacing: '-0.02em',
        }}>{p.initial}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 28,
            letterSpacing: '-0.02em', lineHeight: 1.05, color: FC_BASE_PAL.cream, margin: 0,
          }}>{p.name}</h2>
          <div style={{ fontSize: 12.5, color: FC_BASE_PAL.mute, marginTop: 4 }}>
            <span className="eyebrow no-star" style={{ color: FC_BASE_PAL.sage, fontFamily: 'var(--font-display)' }}>
              Hcp <strong style={{ color: FC_BASE_PAL.cream, fontWeight: 400, fontSize: 16 }}>{p.hcp}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div style={{ padding: '14px 24px 6px' }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 17, lineHeight: 1.35,
          fontStyle: 'italic', color: FC_BASE_PAL.ink, letterSpacing: '-0.005em',
          paddingLeft: 14, borderLeft: `1px solid ${FC_BASE_PAL.line}`,
        }}>"{p.bio}"</div>
      </div>

      {/* Stats strip */}
      <div style={{ padding: '20px 24px 10px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {[
            { k: 'Jugadas', v: '12' },
            { k: 'Anfitrión', v: '3' },
            { k: 'Compañeros', v: '24' },
          ].map((s) => (
            <div key={s.k} style={{
              background: FC_BASE_PAL.bgRaised, borderRadius: 10,
              border: `1px solid ${FC_BASE_PAL.lineSoft}`, padding: '14px 12px',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 28,
                letterSpacing: '-0.02em', color: FC_BASE_PAL.cream, lineHeight: 1,
              }}>{s.v}</div>
              <div style={{
                fontSize: 10.5, color: FC_BASE_PAL.mute, marginTop: 6,
                letterSpacing: 0.14 + 'em', textTransform: 'uppercase', fontFamily: 'var(--font-display)',
              }}>{s.k}</div>
            </div>
          ))}
        </div>
      </div>

      {/* List of settings rows */}
      <div style={{ padding: '20px 24px 18px' }}>
        <FC_Eyebrow style={{ marginBottom: 8 }}>Tu juego</FC_Eyebrow>
        <FC_Row label="Campo de casa" value={p.homeCourse}/>
        <FC_Row label="Rango preferido" value="Hcp 18 – 38"/>
        <FC_Row label="Días disponibles" value="Sábado, domingo"/>
      </div>

      <div style={{ padding: '0 24px 18px' }}>
        <FC_Eyebrow style={{ marginBottom: 8 }}>Cuenta</FC_Eyebrow>
        <FC_Row label="Email" value="alex@example.com"/>
        <FC_Row label="Notificaciones" value="Activas"/>
        <FC_Row label="Idioma" value="Español"/>
      </div>

      <div style={{ padding: '6px 24px 30px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <FC_Primary full onClick={() => {}}>Editar perfil</FC_Primary>
        <FC_Ghost full onClick={() => app.replace('onboarding-welcome')}>Cerrar sesión</FC_Ghost>
      </div>
    </>
  );
}

function FC_Row({ label, value }) {
  return (
    <div style={{
      padding: '14px 0', borderBottom: `1px solid ${FC_BASE_PAL.lineSoft}`,
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12,
    }}>
      <span style={{
        fontFamily: 'var(--font-display)', fontSize: 10.5,
        letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: FC_BASE_PAL.mute,
      }}>{label}</span>
      <span style={{
        fontFamily: 'var(--font-display)', fontSize: 16, color: FC_BASE_PAL.cream,
        letterSpacing: '-0.005em', textAlign: 'right',
        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0,
      }}>{value}</span>
    </div>
  );
}

Object.assign(window, { FC_Create, FC_Mis, FC_Profile, FC_Field, FC_Value, FC_Row, FC_Empty });
