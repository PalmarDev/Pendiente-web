import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
const heading = localFont({
 src: '../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
 variable: '--font-heading', display: 'swap', weight: '300 700',
});
const body = localFont({
 src: '../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2',
 variable: '--font-copy', display: 'swap', weight: '100 1000',
});
export const metadata: Metadata = {
 title:'Pendiente | Tus cámaras pueden hacer mucho más que grabar',
 description:'Conoce cómo Pendiente busca ayudarte a supervisar tu negocio. Explora ejemplos ilustrativos y conversa con La Contra Tech sobre una demostración o un posible piloto.',
 applicationName:'Pendiente',
 authors:[{name:'La Contra Tech, C.A.',url:'https://la-contra-tech.vercel.app'}],
 openGraph:{title:'Tus cámaras pueden hacer mucho más que grabar. | Pendiente',description:'Una forma más inteligente de supervisar tu negocio. Descubre demostraciones ilustrativas y conoce cómo conversar sobre una experiencia piloto.',type:'website',locale:'es_VE',siteName:'Pendiente'},
 twitter:{card:'summary',title:'Pendiente | La Contra Tech',description:'Conoce nuevas formas de supervisar tu negocio. Ejemplos ilustrativos y preparación para experiencias piloto.'},
 robots:{index:false,follow:false},
};
export const viewport: Viewport = {themeColor:'#070b0c',colorScheme:'dark light'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es" className={`${heading.variable} ${body.variable}`}><body>{children}</body></html>}
