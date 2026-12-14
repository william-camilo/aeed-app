import type { Metadata, Viewport } from 'next';
import './globals.css';
import './acesso.css';
export const metadata:Metadata={metadataBase:new URL('https://assistenteaeed.com.br'),title:'AEED na Prática | Assistente de atendimento ao cliente',openGraph:{images:['/aeed-marca.webp'],locale:'pt_BR',siteName:'AEED na Prática'},description:'Conduza conversas com clareza. Assistente, treinamento e conteúdos do Método AEED para atendentes e gestores.',manifest:'/manifest.webmanifest',icons:{icon:'/favicon.svg',apple:'/icon-192.png'},appleWebApp:{capable:true,statusBarStyle:'default',title:'AEED'}};
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#f7f1e8'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
