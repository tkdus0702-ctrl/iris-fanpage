import type { ReactNode } from 'react';
export default function WikiSection({id,title,children}:{id:string;title:string;children:ReactNode}) {
 return <details id={id} open className="group scroll-mt-28 border-b border-black/10 py-5"><summary className="cursor-pointer list-none flex items-center gap-3 text-xl sm:text-2xl font-bold"><span className="text-[var(--wiki-accent)] group-open:rotate-90 transition-transform text-sm">▶</span>{title}</summary><div className="mt-5 pl-1 text-sm leading-7 sm:text-base">{children}</div></details>;
}
