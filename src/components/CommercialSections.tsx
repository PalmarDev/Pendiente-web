'use client';

import { useRef } from 'react';
import { Activity, BellRing, Clock3, Fingerprint, Search, ShieldCheck, Waypoints } from 'lucide-react';
import { useInViewport } from './useInViewport';

const steps = [
  ['Conocemos tu espacio.', 'Nos cuentas qué necesitas supervisar.'],
  ['Revisamos tus cámaras.', 'Evaluamos si tus equipos pueden utilizarse o qué alternativas necesitas.'],
  ['Preparamos una demostración.', 'Te mostramos un escenario acorde con el alcance disponible.'],
  ['Definimos los próximos pasos.', 'Conversamos sobre una posible experiencia piloto y sus condiciones.'],
];
const evolution = [
  { icon: Activity, name: 'Análisis de afluencia', text: 'Comprender el movimiento y los momentos de mayor actividad.' },
  { icon: Clock3, name: 'Nuevas reglas de supervisión', text: 'Estudiar situaciones y tiempos de observación según cada espacio.' },
  { icon: BellRing, name: 'Alertas en zonas sensibles', text: 'Explorar avisos que ayuden a prestar atención a lugares importantes.' },
  { icon: Search, name: 'Búsqueda y clasificación de eventos', text: 'Facilitar la consulta de lo ocurrido y la organización de información.' },
  { icon: ShieldCheck, name: 'Situaciones asociadas a posibles hurtos', text: 'Estudiar señales para la revisión humana, sin dar por hecho que ocurrió un delito.' },
  { icon: Fingerprint, name: 'Reconocimiento facial', text: 'Explorar únicamente casos autorizados, con privacidad y validación técnica.' },
];

export function GettingStarted() {
  return <section className="getting-started" id="como-comenzamos" aria-labelledby="getting-started-title"><div className="container">
    <div className="section-heading"><div><h2 id="getting-started-title">¿Cómo <em>comenzamos?</em></h2></div><p>No necesitas saber de tecnología. El primer paso es contarnos qué te gustaría supervisar mejor.</p></div>
    <ol className="getting-started-steps">{steps.map(([title, text], index) => <li key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
    <p className="pilot-note">Estamos preparando experiencias piloto. Cada propuesta depende de los equipos, el espacio y las capacidades disponibles para validar.</p>
  </div></section>;
}

export function ProductEvolution() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInViewport(ref);
  return <section className="evolution-section" id="futuro" ref={ref} data-demo-running={visible} aria-labelledby="evolution-title"><div className="container">
    <div className="evolution-heading"><div className="evolution-orbit" aria-hidden="true"><div className="orbit-ring orbit-ring-one"/><div className="orbit-ring orbit-ring-two"/><Waypoints size={54} strokeWidth={1.2}/></div><div><h2 id="evolution-title">Una plataforma que queremos <em>hacer crecer contigo.</em></h2><p>Nuestro objetivo es ampliar las capacidades de Pendiente para responder a nuevas necesidades de seguridad y operación, desde pequeños comercios hasta grandes instalaciones.</p></div></div>
    <div className="future-label"><span/> Visión de evolución · No son funciones comerciales disponibles</div>
    <div className="evolution-grid">{evolution.map(item => <article key={item.name}><item.icon size={23} strokeWidth={1.5}/><div><h3>{item.name}</h3><p>{item.text}</p></div></article>)}</div>
    <p className="future-note">Estos ejemplos requieren estudio, respeto por la privacidad, autorizaciones y validación técnica. No representan compromisos de disponibilidad ni sustituyen el criterio de personal autorizado.</p>
  </div></section>;
}

export function BusinessIllustration({ kind }: { kind: 'store' | 'hotel' | 'office' | 'institution' }) {
  return <svg viewBox="0 0 320 190" className={`business-illustration business-${kind}`} aria-hidden="true" fill="none">
    <path d="M16 166H304M40 180H280" stroke="currentColor" opacity=".18"/>
    {kind === 'store' ? <>
      <path d="M56 160V58H264V160M44 58L68 28H252L276 58Z" fill="#c4d5be" stroke="currentColor" strokeWidth="2"/>
      {[56, 91, 126, 161, 196, 231].map(x => <path key={x} d={`M${x} 58v17q17 18 34 0V58`} fill="#93b397" stroke="currentColor" strokeWidth="1.5"/>)}
      <path d="M77 99H158V148H77ZM184 96H238V160H184Z" fill="#e9eee4" stroke="currentColor" strokeWidth="2"/><path d="M91 113H144M91 130H144M207 101V156" stroke="currentColor" opacity=".6"/>
      <path d="M72 92H164V153H72Z" stroke="currentColor" strokeDasharray="5 5"/>
    </> : kind === 'hotel' ? <>
      <path d="M86 162V27H231V162M67 162H252" fill="#c4d5be" stroke="currentColor" strokeWidth="2"/>
      {[49, 80, 111].map(y => [105, 144, 183].map(x => <path key={`${x}-${y}`} d={`M${x} ${y}h23v18h-23Z`} fill="#e9eee4" stroke="currentColor" strokeWidth="1.5"/>))}
      <path d="M142 162V139H176V162M76 23H242" stroke="currentColor" strokeWidth="2"/>
    </> : kind === 'office' ? <>
      <path d="M45 160V37H275V160M160 38V157M46 90H273" fill="#c4d5be" stroke="currentColor" strokeWidth="2"/>
      <path d="M65 72V53H140V72M180 72V53H254V72M64 142V117H138V142M181 142V117H254V142" fill="#e9eee4" stroke="currentColor" strokeWidth="2"/>
      <path d="M83 117V102M118 117V102M200 117V102M235 117V102" stroke="currentColor" strokeWidth="5"/>
    </> : <>
      <path d="M51 61L160 20L269 61ZM54 151H266V165H54Z" fill="#c4d5be" stroke="currentColor" strokeWidth="2"/>
      {[76, 123, 170, 217].map(x => <path key={x} d={`M${x} 76h26v75h-26Z`} fill="#e9eee4" stroke="currentColor" strokeWidth="2"/>)}
      <path d="M44 68H277M44 171H277" stroke="currentColor" strokeWidth="2"/>
    </>}
    <g className="business-camera"><rect x="244" y="9" width="42" height="27" rx="5" fill="#e9eee4" stroke="currentColor" strokeWidth="1.5"/><path d="M253 19h17v8h-17zM270 20l8-5v14l-8-4M265 36v9h17" stroke="currentColor" strokeWidth="1.5"/></g>
    <path className="business-camera-sight" d="M244 34L168 125L246 141Z" fill="currentColor" opacity=".07"/>
    <circle cx="37" cy="145" r="5" fill="currentColor"/><path d="M37 152v14m-6-7h12" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
  </svg>;
}
