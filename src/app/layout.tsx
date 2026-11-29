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
 title:'Pendiente | Visión artificial con contexto · La Contra Tech',
 description:'Explora Pendiente, de La Contra Tech, C.A., impulsado por Vision AI. Base de piloto para personas, zonas, eventos e imágenes de evidencia. Demo simulada.',
 applicationName:'Pendiente',
 authors:[{name:'La Contra Tech, C.A.',url:'https://la-contra-tech.vercel.app'}],
 openGraph:{title:'Pendiente · Tus espacios, una nueva perspectiva',description:'Personas, zonas y eventos con contexto. Un producto de La Contra Tech, C.A., impulsado por Vision AI. Explora la demo simulada.',type:'website',locale:'es_VE',siteName:'Pendiente'},
 twitter:{card:'summary',title:'Pendiente | La Contra Tech',description:'Visión artificial con contexto. Explora una demo simulada y conoce la base de piloto.'},
 robots:{index:false,follow:false},
};
export const viewport: Viewport = {themeColor:'#070b0c',colorScheme:'dark light'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es" className={`${heading.variable} ${body.variable}`}><body>{children}</body></html>}
