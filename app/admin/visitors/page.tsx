import {Suspense} from 'react';
import {notFound} from 'next/navigation';
import {isAdmin} from '../../../lib/iris-admin';
import VisitorDashboard from './VisitorDashboard';
export const metadata={title:'방문 통계',robots:{index:false,follow:false}};
async function Protected(){
 if(!(await isAdmin()))notFound();
 return <VisitorDashboard/>;
}
export default function Page(){return <Suspense fallback={<p>인증 확인 중…</p>}><Protected/></Suspense>}
