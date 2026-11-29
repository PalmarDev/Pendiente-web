'use client';

import { useEffect, useRef, useState } from 'react';
import { Activity, ArrowRight, Camera, Check, CircleDot, Clock3, Layers3, Pause, Play, ScanEye, ShieldCheck } from 'lucide-react';

const scenarios = [
  {
    key: 'restricted', title: 'Área de interés', short: 'Zonas', status: 'Base de piloto',
    detail: 'Una persona entra en una zona delimitada. La escena ilustra cómo relacionar una detección con su contexto.',
    steps: ['Delimitar el área de interés', 'Relacionar presencia y zona', 'Revisar el evento y su imagen'],
    note: 'Personas, zonas, eventos e imágenes de evidencia forman parte de la base de piloto.',
    overlay: 'Zona delimitada', icon: ScanEye,
  },
  {
    key: 'loiter', title: 'Permanencia prolongada', short: 'Permanencia', status: 'En validación',
    detail: 'Una presencia permanece en el área marcada. La regla de tiempo y su comportamiento continúan en validación.',
    steps: ['Definir una regla de tiempo', 'Observar una permanencia', 'Validar el resultado con el equipo'],
    note: 'La permanencia y el merodeo aún no se presentan como funciones comercialmente validadas.',
    overlay: 'Permanencia por validar', icon: Clock3,
  },
  {
    key: 'flow', title: 'Afluencia y movimiento', short: 'Afluencia', status: 'Propuesta futura',
    detail: 'Las trayectorias ilustran una posible lectura del movimiento. Esta demo no realiza conteos ni produce métricas.',
    steps: ['Estudiar el caso de uso', 'Evaluar privacidad y viabilidad', 'Validar antes de ofrecerlo'],
    note: 'La afluencia es una propuesta futura, sujeta a validación, privacidad y autorizaciones.',
    overlay: 'Trayectorias conceptuales', icon: Activity,
  },
  {
    key: 'register', title: 'Supervisión de caja', short: 'Caja', status: 'Propuesta futura',
    detail: 'Una zona de caja muestra un posible contexto de revisión. No hay conexión a ventas ni detección de hurtos.',
    steps: ['Acordar el alcance de revisión', 'Evaluar privacidad y permisos', 'Validar una propuesta específica'],
    note: 'La supervisión de caja es una propuesta futura; no implica detección de hurtos ni integración con un punto de venta.',
    overlay: 'Caja conceptual', icon: Layers3,
  },
] as const;

type Scenario = (typeof scenarios)[number];

function Scene({ scenario }: { scenario: Scenario }) {
  return (
    <div className={`scene scene--${scenario.key}`} role="img" aria-label={`Demo / Simulación: ${scenario.title}. Dos figuras ilustradas, con seguimiento y ${scenario.overlay.toLowerCase()}. No es video real.`}>
      <div aria-hidden="true">
        <div className="scene-noise" /><div className="scene-grid" />
        <div className="scene-room"><div className="room-back" /><div className="room-shelf shelf-a" /><div className="room-shelf shelf-b" /><div className="room-counter" /><div className="room-front" /><div className="room-lamp lamp-one" /><div className="room-lamp lamp-two" /></div>
        <svg className="scene-paths" viewBox="0 0 640 390" preserveAspectRatio="none"><path d="M140 345 C150 250 390 330 350 190 S450 130 510 110" /><path d="M560 340 C460 310 510 260 480 180" /></svg>
        {['one', 'two'].map((person, index) => (
          <div key={person} className={`tracked-person tracked-person-${person}`}>
            <div className="person"><i className="person-head" /><i className="person-body" /><i className="person-leg left" /><i className="person-leg right" /></div>
            <div className="tracking-box"><span className="track-label">PERSONA {index === 0 ? 'A' : 'B'}</span><span className="track-corner" /></div>
          </div>
        ))}
        <div className="restricted-zone"><span>{scenario.overlay}</span></div>
        <div className="dwell-marker"><Clock3 size={15} /> Regla en validación</div>
        <div className="register-marker">CAJA / CONCEPTO</div>
        <div className="scene-timestamp"><Camera size={13} /> CÁMARA ILUSTRADA</div>
        <div className="scene-visual-tag"><CircleDot size={12} /> DEMO / SIMULACIÓN</div>
      </div>
    </div>
  );
}

export function DemoPanel({ motionAllowed, reducedMotion }: { motionAllowed: boolean; reducedMotion: boolean }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const running = motionAllowed && playing && inView;
  const scenario = scenarios[active];

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setActive(value => (value + 1) % scenarios.length), 8000);
    return () => window.clearInterval(timer);
  }, [running]);

  function selectScenario(index: number) {
    setActive(index);
    setPlaying(false);
  }

  return (
    <div className="demo-panel" ref={panelRef} data-demo-running={running}>
      <div className="demo-controls">
        <div className="scenario-selector" role="group" aria-label="Escenarios de demostración">
          {scenarios.map((item, index) => <button type="button" key={item.key} aria-pressed={active === index} aria-controls="demo-summary" onClick={() => selectScenario(index)}><item.icon size={16} />{item.short}</button>)}
        </div>
        <button type="button" className="demo-pause" onClick={() => setPlaying(value => !value)} disabled={!motionAllowed}>
          {playing && motionAllowed ? <Pause size={15} /> : <Play size={15} />}
          {reducedMotion ? 'Movimiento reducido' : !motionAllowed ? 'Movimiento pausado' : playing ? 'Pausar demo' : 'Reproducir demo'}
        </button>
      </div>
      <div className="monitor-outer"><div className="monitor-glow" />
        <div className="monitor-frame">
          <div className="monitor-top"><div className="monitor-brand"><div className="brand-symbol"><ScanEye size={18} /></div><span>PENDIENTE<span className="brand-accent">.</span></span><span className="monitor-subbrand">/ EXPLORADOR DE ESCENARIOS</span></div><span className="monitor-live">DEMO / SIMULACIÓN</span></div>
          <div className="monitor-body">
            <div className="monitor-sidebar" aria-hidden="true"><div className="side-active"><Camera size={17} /></div><Activity size={17} /><Layers3 size={17} /><ShieldCheck size={17} /></div>
            <div className="monitor-main"><div className="monitor-toolbar"><div><span className="tiny-kicker">ESPACIO ILUSTRADO / SIN CONEXIÓN A CÁMARAS</span><h3>{scenario.title}</h3></div><span className="camera-count"><Camera size={14} /> Vista ilustrada</span></div>
              <Scene key={scenario.key} scenario={scenario} />
              <div className="monitor-bottom"><span><CircleDot size={14} />{scenario.status}</span><span>NO ES VIDEO REAL</span></div>
            </div>
            <aside className="monitor-events" aria-label="Cómo leer esta simulación"><div className="events-head">LECTURA DE LA ESCENA</div><ol className="demo-steps">{scenario.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol><div className="events-note"><ShieldCheck size={16} /><span>Sin imágenes, nombres ni registros de clientes.</span></div></aside>
          </div>
        </div>
      </div>
      <div id="demo-summary" className="scenario-control" aria-live={running ? 'off' : 'polite'} aria-atomic="true">
        <div className="scenario-main"><span className={`scenario-tag maturity-${scenario.key}`}><Check size={13} />{scenario.status}</span><h3>{scenario.title}</h3><p>{scenario.detail}</p></div><span className="scenario-position">{String(active + 1).padStart(2, '0')} <ArrowRight size={17} /> 04</span>
      </div>
      <p className="scenario-note">{scenario.note}</p>
      <div className="disclaimer"><ShieldCheck size={16} /><span>Demo / Simulación. Escenas generadas con CSS; no son grabaciones ni resultados de detección. La disponibilidad depende del alcance del piloto y de su validación.</span></div>
    </div>
  );
}
