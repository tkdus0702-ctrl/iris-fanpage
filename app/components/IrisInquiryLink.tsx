'use client';
import {usePathname} from 'next/navigation';
import Link from 'next/link';
import type {CSSProperties} from 'react';
const linkStyle: CSSProperties = {display:'inline-flex',gap:8,alignItems:'center',border:'1px solid #d6b8ce',background:'#fcf9fb',borderRadius:10,padding:'9px 18px',fontWeight:700};
export default function IrisInquiryLink(){
 const path=usePathname();
 if(!path||/^\/(?:admin|owner|api)(?:\/|$)/.test(path))return null;
 return <footer style={{textAlign:'center',padding:'16px 20px',color:'#76516c',fontSize:13}}><nav aria-label="사이트 지원" style={{display:'flex',justifyContent:'center',alignItems:'center',flexWrap:'wrap',gap:8}}><Link href="/inquiry" style={linkStyle}>✉ 문의하기</Link><Link href="/patch-notes" style={linkStyle} aria-current={path==='/patch-notes'?'page':undefined}>▤ 패치노트</Link></nav></footer>;
}
