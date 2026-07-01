// Forest Club — Chat list, Chat thread, Onboarding.

// ─── Chat list ──────────────────────────────────────────────
function FC_ChatList() {
  const app = useApp();
  const acc = useAccent();
  const items = Array.from(app.joinedIds).map((id) => TEE_TIMES.find((t) => t.id === id)).filter(Boolean);

  // Demo preview data — first message of last sender
  const previewFor = (ttId) => {
    const msgs = app.messages[ttId] || [];
    const m = msgs[msgs.length - 1];
    if (!m) return { text: 'Aún no hay mensajes', time: '' };
    return {
      text: m.isMe ? `Tú: ${m.text}` : `${m.name}: ${m.text}`,
      time: m.time,
    };
  };

  return (
    <>
      <FC_Header
        eyebrow="Conversaciones"
        title="Chats"
        caption={`${items.length} grupo${items.length === 1 ? '' : 's'} activo${items.length === 1 ? '' : 's'}`}
      />

      <div style={{ padding: '8px 0 24px' }}>
        {items.length === 0 ? (
          <div style={{ padding: '24px' }}>
            <FC_Empty
              eyebrow="Tus grupos"
              line="Aún no estás en ninguna salida. Únete a una para empezar a coordinar."
              cta="Descubrir salidas"
              onCta={() => app.setTab('discover')}
            />
          </div>
        ) : items.map((tt, idx) => {
          const { text, time } = previewFor(tt.id);
          const unread = tt.id === 'cccvm' ? 2 : 0;
          return (
            <button key={tt.id} onClick={() => {
              app.setSelectedThreadId(tt.id);
              app.push('chats-thread');
            }} style={{
              width: '100%', padding: '18px 24px',
              borderBottom: idx < items.length - 1 ? `1px solid ${FC_BASE_PAL.lineSoft}` : 'none',
              display: 'flex', gap: 14, alignItems: 'flex-start', textAlign: 'left',
              background: 'transparent',
            }}>
              <div style={{
                width: 50, height: 50, borderRadius: 10, background: FC_BASE_PAL.bgRaised,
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
                    fontFamily: 'var(--font-display)', fontSize: 16,
                    letterSpacing: '-0.01em', color: FC_BASE_PAL.cream, lineHeight: 1.1,
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>{tt.courseShort}</div>
                  <div style={{ fontSize: 11, color: FC_BASE_PAL.mute, letterSpacing: 0.4, flexShrink: 0 }}>{time}</div>
                </div>
                <div style={{
                  fontSize: 12.5, color: FC_BASE_PAL.mute, marginTop: 4,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>{text}</div>
                <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: 10.5,
                    letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: FC_BASE_PAL.sage,
                  }}>{tt.weekdayLong}, {tt.dateNum} · {tt.time}</div>
                  {unread > 0 && (
                    <div style={{
                      minWidth: 20, height: 20, borderRadius: 999, padding: '0 6px',
                      background: acc.color, color: acc.on,
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, fontWeight: 700,
                    }}>{unread}</div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}

// ─── Chat thread ────────────────────────────────────────────
function FC_Thread() {
  const app = useApp();
  const acc = useAccent();
  const tt = TEE_TIMES.find((t) => t.id === app.selectedThreadId) || TEE_TIMES[0];
  const msgs = app.messages[tt.id] || [];
  const [draft, setDraft] = React.useState('');
  const scrollRef = React.useRef(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [msgs.length]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    app.sendMessage(tt.id, text);
    setDraft('');
  };

  return (
    <>
      <div style={{
        padding: `${FC_TOP + 8}px 16px 12px`,
        background: FC_BASE_PAL.bg, borderBottom: `1px solid ${FC_BASE_PAL.lineSoft}`,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <button onClick={() => app.pop()} style={{
          width: 38, height: 38, borderRadius: 999, border: `1px solid ${FC_BASE_PAL.line}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: FC_BASE_PAL.ink,
        }}>
          <Icon name="back" size={16} stroke={1.5}/>
        </button>
        <button onClick={() => {
          app.setSelectedTtId(tt.id);
          app.push('detail');
        }} style={{
          flex: 1, display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10, background: FC_BASE_PAL.bgRaised,
            border: `1px solid ${FC_BASE_PAL.line}`, color: FC_BASE_PAL.cream,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontSize: 17, letterSpacing: '-0.02em',
            flexShrink: 0,
          }}>{tt.dateNum}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 16, color: FC_BASE_PAL.cream,
              letterSpacing: '-0.01em', lineHeight: 1.1,
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>{tt.courseShort}</div>
            <div style={{ fontSize: 11, color: FC_BASE_PAL.mute, marginTop: 3, letterSpacing: 0.3 }}>
              {tt.weekdayLong}, {tt.dateNum} {tt.monthLong} · {tt.time}
            </div>
          </div>
        </button>
        <button style={{ color: FC_BASE_PAL.mute }}>
          <Icon name="users" size={20} stroke={1.4}/>
        </button>
      </div>

      <div ref={scrollRef} style={{
        flex: 1, padding: '20px 18px 16px',
        display: 'flex', flexDirection: 'column', gap: 14,
        overflowY: 'auto',
      }}>
        <div style={{ textAlign: 'center' }}>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: 11,
            letterSpacing: 0.16 + 'em', textTransform: 'uppercase', color: FC_BASE_PAL.mute,
            padding: '4px 12px', background: FC_BASE_PAL.bgRaised, borderRadius: 999,
            border: `1px solid ${FC_BASE_PAL.lineSoft}`,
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
                  {showAvatar && <FC_Avatar player={{ initial: m.name[0] }} host={m.from === 'carlos'} size={30}/>}
                </div>
              )}
              <div style={{ maxWidth: '76%' }}>
                {showAvatar && !isMe && (
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: 11,
                    letterSpacing: 0.14 + 'em', textTransform: 'uppercase',
                    color: FC_BASE_PAL.sage, marginBottom: 4, paddingLeft: 2,
                  }}>{m.name}</div>
                )}
                <div style={{
                  background: isMe ? acc.color : FC_BASE_PAL.bgRaised,
                  color: isMe ? acc.on : FC_BASE_PAL.ink,
                  border: isMe ? 'none' : `1px solid ${FC_BASE_PAL.line}`,
                  borderRadius: isMe ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  padding: '10px 14px', fontSize: 14, lineHeight: 1.4,
                  letterSpacing: 0.05,
                }}>{m.text}</div>
                <div style={{
                  fontSize: 10.5, color: FC_BASE_PAL.mute,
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
        borderTop: `1px solid ${FC_BASE_PAL.lineSoft}`, background: FC_BASE_PAL.bgDeep,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <button style={{
          width: 38, height: 38, borderRadius: 999, border: `1px solid ${FC_BASE_PAL.line}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: FC_BASE_PAL.mute,
          flexShrink: 0,
        }}>
          <Icon name="plus-thin" size={18} stroke={1.5}/>
        </button>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
          placeholder="Escribe un mensaje…"
          style={{
            flex: 1, padding: '10px 16px', borderRadius: 999,
            background: FC_BASE_PAL.bgRaised, color: FC_BASE_PAL.cream, fontSize: 13,
            border: `1px solid ${FC_BASE_PAL.line}`, fontFamily: 'var(--font-sans)',
            outline: 'none', minWidth: 0,
          }}
        />
        <button onClick={send} disabled={!draft.trim()} style={{
          width: 38, height: 38, borderRadius: 999,
          background: draft.trim() ? FC_BASE_PAL.cream : FC_BASE_PAL.bgRaised,
          color: draft.trim() ? FC_BASE_PAL.forest : FC_BASE_PAL.mute,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          transition: 'background 180ms var(--ease-out)',
        }}>
          <Icon name="send" size={16} stroke={1.5}/>
        </button>
      </div>
    </>
  );
}

// ─── Onboarding ─────────────────────────────────────────────
function FC_OnboardWelcome() {
  const app = useApp();
  return (
    <div style={{
      flex: 1, padding: `${FC_TOP + 60}px 32px 40px`,
      display: 'flex', flexDirection: 'column',
      background: `radial-gradient(ellipse at 50% 30%, ${FC_BASE_PAL.bgRaised} 0%, ${FC_BASE_PAL.bg} 60%)`,
    }}>
      <FC_Eyebrow color={FC_BASE_PAL.sage}>Madrid · 2026</FC_Eyebrow>

      <h1 style={{
        fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 64, lineHeight: 0.92,
        letterSpacing: '-0.03em', margin: '28px 0 18px', color: FC_BASE_PAL.cream,
      }}>Encuentra tu cuarteto.</h1>

      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 18, fontStyle: 'italic',
        lineHeight: 1.35, color: FC_BASE_PAL.inkSoft, maxWidth: 290,
      }}>
        Nunca más juegues solo o con el grupo equivocado. Publica tu hora de salida y conecta con golfistas de tu nivel.
      </div>

      <div style={{ flex: 1 }}/>

      {/* Decorative composition */}
      <div style={{
        position: 'absolute', right: -60, top: 180, width: 220, height: 220,
        border: `1px dashed ${FC_BASE_PAL.line}`, borderRadius: 999,
        pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute', right: -120, top: 240, width: 240, height: 240,
        border: `1px dashed ${FC_BASE_PAL.lineSoft}`, borderRadius: 999,
        pointerEvents: 'none',
      }}/>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 30 }}>
        <FC_Primary full onClick={() => app.push('onboarding-auth')}>
          Continuar con email
        </FC_Primary>
        <button onClick={() => app.push('onboarding-auth')} style={{
          padding: '14px 20px', borderRadius: 999,
          background: 'transparent', color: FC_BASE_PAL.cream,
          border: `1px solid ${FC_BASE_PAL.line}`,
          fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 500,
          letterSpacing: 0.12 + 'em', textTransform: 'uppercase',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}>
          <span style={{ width: 14, height: 14, background: '#fff', borderRadius: 2 }}/>
          Continuar con Google
        </button>
        <button onClick={() => app.replace('discover')} style={{
          color: FC_BASE_PAL.mute, fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 500,
          letterSpacing: 0.12 + 'em', textTransform: 'uppercase', padding: '12px 20px',
        }}>Ya tengo cuenta</button>
      </div>
    </div>
  );
}

function FC_OnboardAuth() {
  const app = useApp();
  const [email, setEmail] = React.useState('alex@example.com');
  const [pwd, setPwd] = React.useState('••••••••••');
  return (
    <>
      <FC_TopBar label="Paso 1 de 2" onBack={() => app.pop()}/>

      <div style={{ padding: '24px 24px 14px' }}>
        <FC_Eyebrow>Crea tu cuenta</FC_Eyebrow>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 38, lineHeight: 0.95,
          letterSpacing: '-0.02em', margin: '14px 0 6px', color: FC_BASE_PAL.cream,
        }}>Empieza con tu email.</h1>
        <div style={{ fontSize: 13, color: FC_BASE_PAL.mute, marginTop: 6 }}>
          Te llegará una confirmación. Tu hándicap lo decides tú en el siguiente paso.
        </div>
      </div>

      <div style={{ padding: '12px 24px 20px' }}>
        <FC_Field label="Email">
          <input value={email} onChange={(e) => setEmail(e.target.value)} style={{
            background: 'transparent', border: 'none', outline: 'none', width: '100%',
            fontFamily: 'var(--font-display)', fontSize: 19, color: FC_BASE_PAL.cream,
            letterSpacing: '-0.01em', padding: 0,
          }}/>
        </FC_Field>
        <FC_Field label="Contraseña">
          <input value={pwd} onChange={(e) => setPwd(e.target.value)} type="password" style={{
            background: 'transparent', border: 'none', outline: 'none', width: '100%',
            fontFamily: 'var(--font-display)', fontSize: 19, color: FC_BASE_PAL.cream,
            letterSpacing: '-0.01em', padding: 0,
          }}/>
        </FC_Field>
      </div>

      <div style={{ flex: 1 }}/>

      <div style={{ padding: '16px 24px 30px' }}>
        <FC_Primary full onClick={() => app.push('onboarding-profile')}>Continuar</FC_Primary>
      </div>
    </>
  );
}

function FC_OnboardProfile() {
  const app = useApp();
  const acc = useAccent();
  const [hcp, setHcp] = React.useState(app.profile.hcp);
  const [name, setName] = React.useState(app.profile.name);
  const [home, setHome] = React.useState(app.profile.homeCourse);

  const finish = () => {
    app.setProfile({ ...app.profile, name, hcp, homeCourse: home, initial: name.charAt(0).toUpperCase() || '?' });
    app.replace('discover');
  };

  return (
    <>
      <FC_TopBar label="Paso 2 de 2" onBack={() => app.pop()}/>

      <div style={{ padding: '20px 24px 8px' }}>
        <FC_Eyebrow>Tu perfil de golf</FC_Eyebrow>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 38, lineHeight: 0.95,
          letterSpacing: '-0.02em', margin: '14px 0 6px', color: FC_BASE_PAL.cream,
        }}>¿Cómo juegas?</h1>
        <div style={{ fontSize: 13, color: FC_BASE_PAL.mute, marginTop: 6 }}>
          Te emparejaremos con golfistas en tu rango. Puedes cambiarlo cuando quieras.
        </div>
      </div>

      {/* Huge handicap stepper */}
      <div style={{ padding: '24px 24px 8px' }}>
        <FC_Eyebrow color={FC_BASE_PAL.mute}>Hándicap</FC_Eyebrow>
        <div style={{
          marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: FC_BASE_PAL.bgRaised, border: `1px solid ${FC_BASE_PAL.line}`,
          borderRadius: 14, padding: '12px 14px',
        }}>
          <button onClick={() => setHcp(Math.max(0, hcp - 1))} style={{
            width: 44, height: 44, borderRadius: 999,
            background: FC_BASE_PAL.bgDeep, color: FC_BASE_PAL.cream,
            border: `1px solid ${FC_BASE_PAL.line}`,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 24, lineHeight: 1,
          }}>–</button>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 72, fontWeight: 400,
            letterSpacing: '-0.04em', color: FC_BASE_PAL.cream, lineHeight: 0.9,
          }}>{hcp}</div>
          <button onClick={() => setHcp(Math.min(54, hcp + 1))} style={{
            width: 44, height: 44, borderRadius: 999,
            background: acc.color, color: acc.on,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 24, lineHeight: 1,
          }}>+</button>
        </div>
        <div style={{ fontSize: 11.5, color: FC_BASE_PAL.muteDeep, marginTop: 8, textAlign: 'center' }}>
          Rango federación 0 – 54. Autodeclarado.
        </div>
      </div>

      <div style={{ padding: '14px 24px 22px' }}>
        <FC_Field label="Nombre">
          <input value={name} onChange={(e) => setName(e.target.value)} style={{
            background: 'transparent', border: 'none', outline: 'none', width: '100%',
            fontFamily: 'var(--font-display)', fontSize: 19, color: FC_BASE_PAL.cream,
            letterSpacing: '-0.01em', padding: 0,
          }}/>
        </FC_Field>
        <FC_Field label="Campo de casa" hint="Aparecerá en tu perfil. Puedes dejarlo en blanco.">
          <FC_Value>{home}</FC_Value>
        </FC_Field>
      </div>

      <div style={{ flex: 1 }}/>

      <div style={{ padding: '16px 24px 30px' }}>
        <FC_Primary full onClick={finish}>Empezar a jugar</FC_Primary>
      </div>
    </>
  );
}

Object.assign(window, {
  FC_ChatList, FC_Thread,
  FC_OnboardWelcome, FC_OnboardAuth, FC_OnboardProfile,
});
