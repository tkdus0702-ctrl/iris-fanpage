import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import OwnerShell from './OwnerShell';
export const metadata:Metadata={title:'제작자 관리',robots:{index:false,follow:false}};
export default function Layout({children}:{children:ReactNode}){return <OwnerShell>{children}</OwnerShell>;}
