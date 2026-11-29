'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Activity, ArrowDownRight, ArrowRight, Camera, Eye, Instagram, Layers3, LockKeyhole, Mail, Menu, Pause, Phone, Play, ScanEye, ShieldCheck, X } from 'lucide-react';
import { DemoPanel } from './DemoPanel';
import { HeroMonitor } from './HeroMonitor';
import { BusinessIllustration, GettingStarted, ProductEvolution } from './CommercialSections';
import { useMotionPreference } from './useMotionPreference';
import { contact } from '@/lib/contact';
import contactStyles from './ContactSection.module.css';
import { useInViewport } from './useInViewport';

const capabilities = [
 {icon:ScanEye,name:'Supervisar áreas importantes',text:'Destaca lo que ocurre en lugares que requieren especial atención.',status:'Base piloto',detail:'Presencia de personas en zonas delimitadas. Las reglas de permanencia siguen en validación.'},
 {icon:Eye,name:'Revisar situaciones registradas',text:'Consulta eventos e imágenes que ayudan a comprender qué sucedió.',status:'Base piloto',detail:'Eventos e imágenes para la revisión humana, según el alcance acordado para la experiencia piloto.'},
 {icon:Layers3,name:'Organizar la información',text:'Reúne observaciones importantes para facilitar su consulta.',status:'Base piloto y evolución',detail:'La base piloto reúne eventos. La búsqueda y clasificación ampliadas forman parte de la visión futura.'},
 {icon:Activity,name:'Crear nuevas formas de supervisión',text:'Nuestra visión es ampliar las situaciones que Pendiente podrá identificar según las necesidades de distintos negocios.',status:'En validación y a futuro',detail:'Permanencia en validación; afluencia futura y supervisión de caja como concepto en desarrollo.'},
];
const audiences = [
 {kind:'store',name:'Tiendas y supermercados',text:'Supervisa depósitos, entradas, pasillos y otras áreas importantes.'},
 {kind:'hotel',name:'Hoteles y edificios',text:'Explora nuevas formas de observar accesos y espacios compartidos.'},
 {kind:'office',name:'Empresas y oficinas',text:'Apoya la revisión de situaciones en áreas que requieren control.'},
 {kind:'institution',name:'Instituciones',text:'Conoce cómo podrían organizarse eventos visuales para apoyar procedimientos de supervisión.'},
] as const;

export function PendienteExperience(){
 const [menuOpen, setMenuOpen] = useState(false);
 const [motionPaused, setMotionPaused] = useState(false);
 const menuButtonRef = useRef<HTMLButtonElement>(null);
 const headerRef = useRef<HTMLElement>(null);
 const contactRef = useRef<HTMLElement>(null);
 const contactInView = useInViewport(contactRef);
 const motionPreference = useMotionPreference();
 const reducedMotion = motionPreference === 'reduced';
 const motionAllowed = motionPreference === 'running' && !motionPaused;

 useEffect(() => {
  if (!menuOpen) return;
  function onKey(event: KeyboardEvent) {
   if (event.key === 'Escape') { setMenuOpen(false); menuButtonRef.current?.focus(); }
  }
  function onPointer(event: PointerEvent) {
   if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false);
  }
  const desktop = window.matchMedia('(min-width: 851px)');
  const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
  document.addEventListener('keydown', onKey);
  document.addEventListener('pointerdown', onPointer);
  desktop.addEventListener('change', closeOnDesktop);
  return () => {
   document.removeEventListener('keydown', onKey);
   document.removeEventListener('pointerdown', onPointer);
   desktop.removeEventListener('change', closeOnDesktop);
  };
 }, [menuOpen]);
 return <div className="site-shell" id="top" data-motion={motionAllowed ? "running" : "paused"}>
  <a className="skip-link" href="#main-content">Saltar al contenido</a>
  <header className="site-header" ref={headerRef}><div className="header-inner">
   <a href="#top" className="brand" aria-label="Pendiente. Por La Contra Tech, volver al inicio"><span className="brand-mark"><ScanEye size={21}/></span><span>PENDIENTE<span className="brand-accent">.</span><small>POR LA CONTRA TECH</small></span></a>
   <nav className={'nav '+(menuOpen?'nav-open':'')} id="primary-navigation" aria-label="Navegación principal">
    <a href="#plataforma" onClick={()=>setMenuOpen(false)}>Cómo funciona</a>
    <a href="#capacidades" onClick={()=>setMenuOpen(false)}>Cómo te ayuda</a>
    <a href="#sectores" onClick={()=>setMenuOpen(false)}>Para tu negocio</a>
    <a href="#como-comenzamos" onClick={()=>setMenuOpen(false)}>Cómo comenzar</a>
    <a href="#contacto" className="nav-mobile-cta" onClick={()=>setMenuOpen(false)}>Solicitar demostración</a>
   </nav>
   <a className="button button-small header-cta" href="#contacto">Solicitar demo <ArrowRight size={16}/></a>
   <button type="button" className="motion-toggle" disabled={reducedMotion} onClick={() => setMotionPaused(value => !value)} aria-label={reducedMotion ? "Movimiento reducido por preferencia del sistema" : motionPaused ? "Reanudar animaciones" : "Pausar animaciones"} title={reducedMotion ? "Movimiento reducido por preferencia del sistema" : motionPaused ? "Reanudar animaciones" : "Pausar animaciones"}>{motionAllowed ? <Pause size={16}/> : <Play size={16}/>}<span>{reducedMotion ? "Movimiento reducido" : motionPaused ? "Reanudar" : "Pausar"}</span></button>
   <button type="button" ref={menuButtonRef} aria-expanded={menuOpen} aria-controls="primary-navigation" className="mobile-toggle" aria-label={menuOpen?'Cerrar menú':'Abrir menú'} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X size={23}/>:<Menu size={23}/>}</button>
  </div></header>
  <main id="main-content" tabIndex={-1}>
   <section className="hero" aria-labelledby="hero-title">
    <div className="hero-background" aria-hidden="true"><div className="hero-glow glow-one"/><div className="hero-glow glow-two"/><div className="hero-lines"/></div>
    <div className="hero-content container"><div className="hero-text">
     <h1 id="hero-title">Tus cámaras pueden hacer <span>mucho más que grabar.</span></h1>
     <p>Pendiente es una solución de vigilancia inteligente que busca ayudarte a identificar situaciones importantes en tu negocio y revisar lo ocurrido desde un solo lugar.</p>
     <p className="hero-support">Más información sobre tus espacios.<br/>Más herramientas para supervisarlos.</p>
     <div className="hero-actions"><a href="#plataforma" className="button button-primary">Mira cómo funciona <ArrowRight size={18}/></a><a href="#contacto" className="button button-ghost">Solicita una demostración <ArrowDownRight size={18}/></a></div>
     <div className="hero-trust"><span><ShieldCheck size={15}/> Demostración ilustrativa</span><span><Camera size={15}/> En preparación para pilotos</span></div>
    </div><HeroMonitor motionAllowed={motionAllowed}/></div>
    <div className="hero-bottom container"><a href="#que-es">CONOCE PENDIENTE</a><a className="scroll-cue" href="#que-es" aria-label="Conocer qué es Pendiente"><ArrowRight size={19}/></a><span>CÁMARAS CON MÁS POSIBILIDADES</span></div>
   </section>
   <section className="intro-band" id="que-es" aria-labelledby="intro-title"><div className="container intro-content">
    <div><h2 id="intro-title">Una forma más inteligente de <em>supervisar tu negocio.</em></h2></div>
    <div className="intro-copy"><p>Imagina que tus cámaras no solo graban, sino que también pueden ayudarte a identificar cuándo una persona entra a un lugar restringido o cuándo ocurre una situación que merece tu atención.</p><p>Pendiente está siendo desarrollado para convertir imágenes de cámaras compatibles en información útil que puedas consultar fácilmente.</p><p className="intro-pilot"><span className="live-dot"/> En preparación para experiencias piloto.</p></div>
   </div></section>
   <section className="product-section" id="plataforma" aria-labelledby="demo-title"><div className="container">
    <div className="section-heading"><div><h2 id="demo-title">Mira lo que podría pasar.<br/><em>Explora cómo revisarlo.</em></h2></div><p>Elige una situación cotidiana. Observa el ejemplo y conoce qué forma parte de la base piloto, qué está en validación y qué imaginamos para el futuro.</p></div>
    <DemoPanel motionAllowed={motionAllowed} reducedMotion={reducedMotion}/>
   </div></section>
   <section className="capabilities-section" id="capacidades" aria-labelledby="capabilities-title"><div className="container">
    <div className="section-heading"><div><h2 id="capabilities-title">¿Qué podrá ayudarte a hacer <em>Pendiente?</em></h2></div><p>Más claridad sobre lo que ocurre en tu espacio, con herramientas pensadas para apoyar a las personas que lo supervisan.</p></div>
    <div className="capability-grid">{capabilities.map(c=><article key={c.name} className="capability"><div className="capability-top"><c.icon size={27} strokeWidth={1.6}/></div><div><h3>{c.name}</h3><p>{c.text}</p></div><details className="capability-detail"><summary>{c.status}<ArrowDownRight size={16}/></summary><p>{c.detail}</p></details></article>)}</div>
   </div></section>
   <section className="architecture-section" id="cuidado" aria-labelledby="care-title"><div className="container architecture-inner">
    <div className="architecture-copy"><h2 id="care-title">La información de tu negocio <em>merece cuidado.</em></h2><p>Pendiente está siendo diseñado con un enfoque que contempla el procesamiento local, la organización de eventos y el control de acceso a la información.</p>
     <div className="architecture-points"><div><Camera size={21}/><span><b>Equipos cerca de tu espacio</b><small>Procesamiento en equipos instalados localmente, según la configuración.</small></span></div><div><LockKeyhole size={21}/><span><b>Acceso según los permisos</b><small>Información disponible según los permisos definidos para cada persona.</small></span></div><div><Eye size={21}/><span><b>Información para revisar</b><small>Eventos e imágenes para facilitar la revisión por personal autorizado.</small></span></div><div><ShieldCheck size={21}/><span><b>Una configuración por evaluar</b><small>Estudiamos distintas opciones de cámaras y equipos según tu espacio.</small></span></div></div>
    </div>
    <div className="network-graphic" role="img" aria-label="Ilustración: tus cámaras, un equipo local y la consulta por personal autorizado; configuración por evaluar."><span className="architecture-label">DE LA CÁMARA A LA REVISIÓN</span><div className="network-grid"/><div className="network-line network-one"/><div className="network-line network-two"/><div className="network-node node-camera"><Camera size={30}/><span>TUS CÁMARAS</span></div><div className="network-node node-edge"><ScanEye size={36}/><span>EQUIPO LOCAL</span></div><div className="network-node node-app"><Eye size={28}/><span>TU REVISIÓN</span></div><div className="network-pulse"/><p className="network-caption">Ilustración del enfoque · Depende de cada configuración</p></div>
   </div></section>
   <section className="audiences-section" id="sectores" aria-labelledby="audiences-title"><div className="container">
    <div className="section-heading"><div><h2 id="audiences-title">¿Para quién <em>está pensado?</em></h2></div><p>Para quienes necesitan comprender mejor lo que ocurre en sus espacios. Estos son ejemplos de aplicaciones posibles, no instalaciones comerciales confirmadas.</p></div>
    <div className="audience-grid">{audiences.map(a=><article className="audience" key={a.kind}><div className="audience-art"><BusinessIllustration kind={a.kind}/></div><h3>{a.name}</h3><p>{a.text}</p><a href="#contacto">Hablemos de tu espacio <ArrowRight size={16}/></a></article>)}</div>
   </div></section>
   <GettingStarted/>
   <ProductEvolution/>
   <section className="about-section" id="nosotros" aria-labelledby="about-title"><div className="container about-inner">
    <div><h2 id="about-title">Creado por <em>La Contra Tech.</em></h2><p>Pendiente es un producto de <strong>La Contra Tech, C.A.</strong>, con tecnología de análisis <strong>Vision AI</strong>. Desarrollamos tecnología y software para construir nuevas formas de trabajar y supervisar.</p><a href={contact.companyHref} className="about-link" target="_blank" rel="noopener noreferrer">Visita La Contra Tech <ArrowRight size={18}/><span className="sr-only"> (abre una pestaña nueva)</span></a></div>
    <div className="about-brand"><Image src="/branding/la-contra-tech.png" alt="La Contra Tech, C.A." width={420} height={420} sizes="(max-width: 850px) 80vw, 420px" className="company-logo"/><small>TECNOLOGÍA · SOFTWARE · INTELIGENCIA ARTIFICIAL</small></div>
   </div></section>
   <section className={`contact-section ${contactStyles.section}`} ref={contactRef} data-contact-visible={contactInView} id="contacto" aria-labelledby="contact-title"><div className={contactStyles.inner}>
    <div className={contactStyles.decor} aria-hidden="true"><div/><div/><div/></div>
    <h2 className={contactStyles.title} id="contact-title">¿Qué te gustaría supervisar mejor en tu negocio?</h2><p className={contactStyles.description}>Cuéntanos qué espacio deseas supervisar. Te ayudaremos a explorar cómo Pendiente podría adaptarse a tus necesidades.</p>
    <div className={contactStyles.actions}><div className={contactStyles.buttons}><a className={`${contactStyles.button} ${contactStyles.primary}`} href={`mailto:${contact.email}?subject=Demostraci%C3%B3n%20de%20Pendiente`}><Mail size={18}/>Solicitar demostración <ArrowRight size={18}/></a><a className={`${contactStyles.button} ${contactStyles.secondary}`} href={contact.phoneHref}><Phone size={18}/>Hablar con nuestro equipo</a></div><a className={contactStyles.email} href={`mailto:${contact.email}`}>{contact.email}</a><div className={contactStyles.channels}><a href={contact.phoneHref}><Phone size={17}/>{contact.phone}</a><a href={contact.instagramHref} target="_blank" rel="noopener noreferrer"><Instagram size={17}/>{contact.instagram}<span className="sr-only"> (abre una pestaña nueva)</span></a></div><small className={contactStyles.privacy}>Tu información se tratará con cuidado. No necesitas enviar grabaciones ni datos sensibles para solicitar información.</small></div>
    <p className={contactStyles.boundary}>Las demostraciones son ilustrativas y el alcance de cada piloto se define según las necesidades del cliente.</p>
   </div></section>
  </main>
  <footer className="footer"><div className="container footer-inner"><a href="#top" className="brand"><span className="brand-mark"><ScanEye size={19}/></span><span>PENDIENTE<span className="brand-accent">.</span><small>POR LA CONTRA TECH</small></span></a><div className="footer-links"><a href="#plataforma">Cómo funciona</a><a href="#capacidades">Cómo te ayuda</a><a href="#futuro">El futuro de Pendiente</a><a href="#contacto">Contacto</a></div><p>© {new Date().getFullYear()} La Contra Tech, C.A. · Todos los derechos reservados.</p></div></footer>
 </div>;
}
