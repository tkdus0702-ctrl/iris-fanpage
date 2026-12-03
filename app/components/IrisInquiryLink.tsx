'use client';
import {usePathname} from 'next/navigation';
import Link from 'next/link';
export default function IrisInquiryLink(){const path=usePathname();if(!path||/^\/(?:admin|owner|api)(?:\/|$)/.test(path))return null;return <footer style={{textAlign:'center',padding:'16px 20px',color:'#76516c',fontSize:13}}><Link href="/inquiry" style={{display:'inline-flex',gap:8,alignItems:'center',border:'1px solid #d6b8ce',background:'#fcf9fb',borderRadius:10,padding:'9px 18px',fontWeight:700}}>✉ 문의하기</Link></footer>;}
