// Shared data + small icon set for the Tee Time redesign.

const TEE_TIMES = [
  {
    id: 'cccvm',
    dayLabel: 'MIÉ',
    dateNum: '27',
    monthLabel: 'MAYO',
    monthLong: 'mayo',
    weekdayLong: 'miércoles',
    time: '08:30',
    course: 'Club de Campo Villa de Madrid',
    courseShort: 'Club de Campo',
    location: 'Carretera de Castilla, km 2 · Madrid',
    locationShort: 'Carretera de Castilla, km 2',
    distanceKm: 8,
    holes: 18,
    transport: 'Buggy',
    hcpMin: 5, hcpMax: 30,
    notes: 'Ronda tranquila, buen ritmo. ¡Apúntate!',
    players: [
      { id: 'carlos', initial: 'C', name: 'Carlos', hcp: 12, host: true },
      { id: 'alex', initial: 'A', name: 'Alex Vaughton', hcp: 28 },
    ],
    capacity: 4,
  },
  {
    id: 'moraleja',
    dayLabel: 'JUE',
    dateNum: '28',
    monthLabel: 'MAYO',
    monthLong: 'mayo',
    weekdayLong: 'jueves',
    time: '08:00',
    course: 'La Moraleja Golf',
    courseShort: 'La Moraleja',
    location: 'Paseo Marquesa Viuda de Aldama, 50 · Alcobendas',
    locationShort: 'Paseo Marquesa Viuda de Aldama',
    distanceKm: 19,
    holes: 18,
    transport: 'Caminando',
    hcpMin: 15, hcpMax: 36,
    notes: 'Sábado por la mañana, ambiente relajado',
    players: [
      { id: 'marta', initial: 'M', name: 'Marta Solís', hcp: 22, host: true },
    ],
    capacity: 4,
  },
  {
    id: 'cng',
    dayLabel: 'DOM',
    dateNum: '31',
    monthLabel: 'MAYO',
    monthLong: 'mayo',
    weekdayLong: 'domingo',
    time: '17:00',
    course: 'Centro Nacional de Golf',
    courseShort: 'Centro Nacional',
    location: 'C. Arroyo del Monte, 5 · Madrid',
    locationShort: 'C. Arroyo del Monte, 5',
    distanceKm: 12,
    holes: 9,
    transport: 'Caminando',
    hcpMin: 20, hcpMax: 45,
    notes: '9 hoyos rápidos después del trabajo',
    players: [
      { id: 'ines', initial: 'I', name: 'Inés Roldán', hcp: 31, host: true },
    ],
    capacity: 4,
  },
  {
    id: 'lerma',
    dayLabel: 'LUN',
    dateNum: '01',
    monthLabel: 'JUNIO',
    monthLong: 'junio',
    weekdayLong: 'lunes',
    time: '09:30',
    course: 'Lerma Golf Club',
    courseShort: 'Lerma',
    location: 'Carretera N-1, km 192 · Burgos',
    locationShort: 'Carretera N-1, km 192',
    distanceKm: 198,
    holes: 18,
    transport: 'Buggy',
    hcpMin: 8, hcpMax: 26,
    notes: 'Desayuno antes y comida en el club',
    players: [
      { id: 'pablo', initial: 'P', name: 'Pablo Mena', hcp: 14, host: true },
      { id: 'lucia', initial: 'L', name: 'Lucía', hcp: 18 },
      { id: 'jaime', initial: 'J', name: 'Jaime', hcp: 22 },
    ],
    capacity: 4,
  },
];

const ME = { initial: 'T', name: 'Tú', hcp: 28 };

const CHAT_THREADS = {
  cccvm: [
    { from: 'carlos', name: 'Carlos', text: '¡Equipo! Confirmada la salida del miércoles 27 a las 08:30. Cuando lleguéis pasamos por la caseta.', time: '19:42' },
    { from: 'alex', name: 'Alex', text: '¡Perfecto! ¿Reservamos buggy entre todos o cada uno el suyo?', time: '19:45' },
    { from: 'me', name: 'Tú', text: 'Yo me apunto a buggy. Si reservas dos lo dividimos al 50.', time: '19:48', isMe: true },
    { from: 'carlos', name: 'Carlos', text: 'Hecho. Dos buggies a mi nombre, ya os lo paso por Bizum el mismo día.', time: '20:01' },
    { from: 'alex', name: 'Alex', text: 'Genial. ¿A qué hora os viene bien quedar antes para calentar?', time: '20:02' },
    { from: 'me', name: 'Tú', text: '20 minutos antes en el putting green me parece bien.', time: '20:04', isMe: true },
  ],
};

// Inline SVG icons (1px hairline, follow currentColor)
const Icon = ({ name, size = 18, stroke = 1.4, style }) => {
  const common = {
    width: size, height: size, viewBox: '0 0 24 24',
    fill: 'none', stroke: 'currentColor',
    strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round',
    style,
  };
  switch (name) {
    case 'pin':
      return (<svg {...common}><path d="M12 21c-4.5-5-7-8.3-7-11.5A7 7 0 1 1 19 9.5C19 12.7 16.5 16 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg>);
    case 'flag':
      return (<svg {...common}><path d="M5 21V4"/><path d="M5 5h11l-2 3 2 3H5"/></svg>);
    case 'cart':
      return (<svg {...common}><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M3 5h3l2 11h11"/><path d="M8 8h12l-2 7"/></svg>);
    case 'walk':
      return (<svg {...common}><circle cx="13" cy="4.5" r="1.6"/><path d="M9 22l2-7-3-3 2-5 4 2 3 3"/><path d="M11 15l-2 4"/></svg>);
    case 'users':
      return (<svg {...common}><circle cx="9" cy="9" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="8" r="2.4"/><path d="M22 18.5a5 5 0 0 0-6-4.5"/></svg>);
    case 'chat':
      return (<svg {...common}><path d="M21 12a8 8 0 1 1-3.6-6.7L21 4l-1 4.6A8 8 0 0 1 21 12z"/></svg>);
    case 'plus':
      return (<svg {...common}><path d="M12 5v14M5 12h14"/></svg>);
    case 'calendar':
      return (<svg {...common}><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>);
    case 'user':
      return (<svg {...common}><circle cx="12" cy="8" r="3.5"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>);
    case 'compass':
      return (<svg {...common}><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>);
    case 'filter':
      return (<svg {...common}><path d="M3 5h18M6 12h12M10 19h4"/></svg>);
    case 'bell':
      return (<svg {...common}><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2.5h-15z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>);
    case 'back':
      return (<svg {...common}><path d="M15 6l-6 6 6 6"/></svg>);
    case 'arrow-right':
      return (<svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>);
    case 'send':
      return (<svg {...common}><path d="M4 12l16-8-5 16-3-7z"/></svg>);
    case 'plus-thin':
      return (<svg {...common}><path d="M12 4v16M4 12h16"/></svg>);
    case 'mic':
      return (<svg {...common}><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>);
    case 'paperclip':
      return (<svg {...common}><path d="M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 6"/></svg>);
    case 'dot':
      return (<svg {...common}><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>);
  }
  return null;
};

Object.assign(window, { TEE_TIMES, CHAT_THREADS, ME, Icon });
