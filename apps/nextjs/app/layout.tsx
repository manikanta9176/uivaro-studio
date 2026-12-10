import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import './globals.css';
export const metadata:Metadata={title:'Uivaro Studio',description:'An original, responsive studio interface by Uivaro.'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
