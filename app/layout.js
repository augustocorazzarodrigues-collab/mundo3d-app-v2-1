import './globals.css';
import Sidebar from '@/components/Sidebar';
export const metadata={title:'Mundo 3D Gestão V2.1 Premium',description:'App premium em Next.js para gestão 3D'};
export default function RootLayout({children}){return <html lang="pt-BR"><body><div className="layout"><Sidebar/><main className="main"><div className="container">{children}</div></main></div></body></html>}
