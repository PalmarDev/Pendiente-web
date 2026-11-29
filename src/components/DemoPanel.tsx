'use client';

import { useEffect, useRef, useState } from 'react';
import { Activity, ArrowRight, Camera, Check, CircleDot, Clock3, Layers3, Pause, Play, ScanEye, ShieldCheck } from 'lucide-react';
import { useInViewport } from './useInViewport';

const scenarios = [
  {
    key: 'restricted', title: 'Entérate cuando alguien entra donde no debería.', short: 'Áreas restringidas', space: 'Depósito del comercio', status: 'Base de piloto',
    detail: 'Visualiza cómo Pendiente puede identificar la presencia de una persona dentro de un área que necesita supervisión, como un depósito o una oficina privada.',
    steps: ['Una persona se acerca al depósito', 'Entra en el área marcada', 'Se registra un evento para revisar'],
    note: 'La base piloto reúne personas, zonas, eventos e imágenes. Pendiente está en preparación para experiencias piloto; el alcance se acuerda para cada espacio.',
    overlay: 'Acceso al depósito', event: 'Persona en área restringida', icon: ScanEye,
  },
  {
    key: 'loiter', title: 'Presta atención a quienes permanecen demasiado tiempo en un lugar.', short: 'Permanencia prolongada', space: 'Acceso del comercio', status: 'En validación',
    detail: 'Explora cómo las reglas de permanencia podrían ayudar a destacar situaciones que requieren observación.',
    steps: ['Una persona permanece en la zona', 'El contador ilustra el tiempo transcurrido', 'La situación se señala para revisión'],
    note: 'Capacidad en validación. El contador y su duración son ilustrativos; las reglas de tiempo y sus resultados deben validarse antes de ofrecerse.',
    overlay: 'Zona de observación', event: 'Permanencia para revisar', icon: Clock3,
  },
  {
    key: 'flow', title: 'Conoce mejor el movimiento de personas en tu negocio.', short: 'Movimiento de clientes', space: 'Entrada del comercio', status: 'Capacidad futura',
    detail: 'Descubre nuestra visión de futuras herramientas para conocer cuántas personas pasan por determinadas áreas y comprender mejor los momentos de mayor actividad.',
    steps: ['Personas entran y salen del comercio', 'Un conteo ilustra los movimientos', 'Una gráfica muestra actividad de ejemplo'],
    note: 'Capacidad futura. Las cantidades y la gráfica son ejemplos inventados; esta demostración no cuenta personas ni genera mediciones reales.',
    overlay: 'Entrada y salida', event: 'Movimiento de ejemplo', icon: Activity,
  },
  {
    key: 'register', title: 'Más atención a uno de los espacios importantes de tu comercio.', short: 'Supervisión de caja', space: 'Mostrador y caja', status: 'Concepto en desarrollo',
    detail: 'Explora cómo podrían configurarse observaciones para apoyar la supervisión de cajas registradoras y otras zonas sensibles.',
    steps: ['Se señala el espacio de caja', 'Aparece una observación de ejemplo', 'El personal consulta la imagen y el evento'],
    note: 'Concepto en desarrollo. Requiere evaluación y validación; no implica detección de hurtos ni conexión con ventas o un punto de venta.',
    overlay: 'Zona de caja', event: 'Observación en zona de caja', icon: Layers3,
  },
] as const;

type Scenario = (typeof scenarios)[number];

export function CameraScene({ scenarioKey = 'restricted' }: { scenarioKey?: Scenario['key'] }) {
  const scenario = scenarios.find(item => item.key === scenarioKey) ?? scenarios[0];
  return (
    <div className={`scene scene--${scenario.key}`} role="img" aria-label={`Demo / Simulación: ${scenario.title} Comercio ilustrado con personas, cámara y ${scenario.overlay.toLowerCase()}. ${scenario.event}. ${scenario.status}. No es video real.`}>
      <div aria-hidden="true">
        <div className="scene-noise" /><div className="scene-grid" />
        <div className="scene-room"><div className="room-back" /><div className="room-shelf shelf-a" /><div className="room-shelf shelf-b" /><div className="room-counter" /><div className="room-front" /><div className="room-lamp lamp-one" /><div className="room-lamp lamp-two" /></div>
        <div className="scene-camera"><Camera size={24} strokeWidth={1.5}/><span className="camera-sight"/></div>
        <svg className="scene-paths" viewBox="0 0 640 390" preserveAspectRatio="none"><path d="M140 345 C150 250 390 330 350 190 S450 130 510 110" /><path d="M560 340 C460 310 510 260 480 180" /></svg>
        {['one', 'two'].map((person, index) => (
          <div key={person} className={`tracked-person tracked-person-${person}`}>
            <div className="person"><i className="person-head" /><i className="person-body" /><i className="person-leg left" /><i className="person-leg right" /></div>
            <div className="tracking-box"><span className="track-label">PERSONA {index === 0 ? 'A' : 'B'}</span><span className="track-corner" /></div>
          </div>
        ))}
        <div className="restricted-zone"><span>{scenario.overlay}</span></div>
        <div className="dwell-marker"><Clock3 size={15} /><span>Tiempo de ejemplo</span><span className="dwell-window"><span className="dwell-ticks"><b>00:15</b><b>00:00</b><b>00:05</b><b>00:10</b><b>00:15</b></span></span></div>
        <div className="register-marker">ZONA DE CAJA</div>
        <div className="scene-event"><span className="scene-event-icon"><Check size={14}/></span><span><b>{scenario.event}</b><small>Ejemplo · Para revisión</small></span></div>
        <div className="scene-timestamp"><Camera size={13} /> CÁMARA ILUSTRADA</div>
        <div className="scene-visual-tag"><CircleDot size={12} /> DEMO / SIMULACIÓN</div>
      </div>
    </div>
  );
}

export function DemoPanel({ motionAllowed, reducedMotion }: { motionAllowed: boolean; reducedMotion: boolean }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(panelRef);
  const running = motionAllowed && playing && inView;
  const scenario = scenarios[active];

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
            <div className="monitor-main"><div className="monitor-toolbar"><div><span className="tiny-kicker">COMERCIO ILUSTRADO</span><h3>{scenario.space}</h3></div><span className="camera-count"><Camera size={14} /> Vista ilustrada</span></div>
              <CameraScene key={scenario.key} scenarioKey={scenario.key} />
              <div className="monitor-bottom"><span><CircleDot size={14} />{scenario.status}</span><span>NO ES VIDEO REAL</span></div>
            </div>
            <aside className="monitor-events" aria-label="Cómo leer esta simulación"><div className="events-head">ASÍ PODRÍAS REVISARLO</div><ol className="demo-steps">{scenario.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol><div className="event-preview" key={scenario.key}>{scenario.key === 'flow' ? <><span>ACTIVIDAD ILUSTRATIVA</span><div className="flow-totals"><b>12 <small>entradas</small></b><b>9 <small>salidas</small></b></div><div className="flow-chart" role="img" aria-label="Gráfica de actividad inventada: menor por la mañana, mayor al mediodía y menor al cierre.">{[30, 48, 40, 72, 95, 68, 45].map((height, index) => <i key={index} style={{ height: `${height}%` }}/>)}</div><small>Mañana · Mediodía · Cierre</small></> : <><span>EVENTO ILUSTRATIVO</span><Camera size={24}/><b>{scenario.event}</b><small>Imagen de ejemplo · Para revisión</small></>}</div><div className="events-note"><ShieldCheck size={16} /><span>Ilustraciones propias. Sin datos de clientes.</span></div></aside>
          </div>
        </div>
      </div>
      <div id="demo-summary" className="scenario-control" aria-live={running ? 'off' : 'polite'} aria-atomic="true">
        <div className="scenario-main"><span className={`scenario-tag maturity-${scenario.key}`}><Check size={13} />{scenario.status}</span><h3>{scenario.title}</h3><p>{scenario.detail}</p></div><span className="scenario-position">{String(active + 1).padStart(2, '0')} <ArrowRight size={17} /> 04</span>
      </div>
      <p className="scenario-note">{scenario.note}</p>
      {scenario.key === 'flow' && <div className="flow-mobile-preview"><div className="flow-totals"><b>12 <small>entradas de ejemplo</small></b><b>9 <small>salidas de ejemplo</small></b></div><div className="flow-chart" role="img" aria-label="Gráfica de actividad inventada: menor por la mañana, mayor al mediodía y menor al cierre.">{[30, 48, 40, 72, 95, 68, 45].map((height, index) => <i key={index} style={{ height: `${height}%` }}/>)}</div><p>Mañana · Mediodía · Cierre. Son cifras inventadas.</p></div>}
      <div className="disclaimer"><ShieldCheck size={16} /><span>Demo / Simulación. Escenas generadas con CSS; no son grabaciones ni resultados de detección. La disponibilidad depende del alcance del piloto y de su validación.</span></div>
    </div>
  );
}
