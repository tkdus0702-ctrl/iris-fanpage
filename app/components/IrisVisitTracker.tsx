'use client';
import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';
const storageKey='iris-visitor-consent-v1';
const allowed=/^(?:\/|\/(?:wiki|covers|shorts|notice|statistics)|\/wiki\/members\/(?:ira|sangchu|seon|rubit|sebek))$/;
export default function IrisVisitTracker(){
 const path=usePathname();
 const [choice,setChoice]=useState<'loading'|'ask'|'yes'|'no'>('loading');
 const [open,setOpen]=useState(false);
 const last=useRef('');
 useEffect(()=>{try{const value=localStorage.getItem(storageKey);setChoice(value==='yes'||value==='no'?value:'ask');}catch{setChoice('ask');}},[]);
 useEffect(()=>{
  if(choice!=='yes'||!path||!allowed.test(path)||last.current===path)return;
  last.current=path;
  void fetch('/api/visitors/record',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({path,consent:true}),cache:'no-store',credentials:'same-origin',keepalive:true}).then(r=>{if(!r.ok){last.current='';console.warn('IRIS visit record:',r.status);}}).catch(()=>{last.current='';});
 },[path,choice]);
 function choose(v:'yes'|'no'){try{localStorage.setItem(storageKey,v);}catch{}setChoice(v);setOpen(false);if(v==='no')last.current='';}
 if(!path||!allowed.test(path)||choice==='loading')return null;
 return <div style={choice==='ask'||open?{position:'fixed',bottom:'max(12px, env(safe-area-inset-bottom))',left:12,right:12,maxWidth:560,margin:'0 auto',zIndex:10000,fontSize:13,color:'#443747',maxHeight:'65vh',overflowY:'auto',boxShadow:'0 6px 30px #0003',borderRadius:12}:{maxWidth:1400,margin:'0 auto',padding:'12px 20px',fontSize:12,color:'#76516C'}}>
  {choice==='ask'||open?<div style={{border:'1px solid #E5CCDD',background:'#FCF9FB',borderRadius:12,padding:12,lineHeight:1.7}}>
   <strong>방문 통계 설정</strong><p>사이트 이용 현황을 파악하기 위해 동의한 방문자의 IP 주소를 비밀키 기반의 식별값으로 변환하여 접속 시간 및 방문 페이지 정보와 함께 최대 30일간 보관합니다.</p>
   <p>원본 IP 주소는 방문 통계 데이터베이스에 저장하지 않으며, 변환된 식별값을 복호화하여 원본 IP 주소를 확인할 수 없습니다. 사이트 제작자 역시 방문 통계 화면에서 원본 IP 주소를 확인할 수 없으며, 변환된 식별값과 방문 기록만 열람할 수 있습니다.</p>
   <p>동의하지 않아도 사이트 이용에 어떠한 제한도 없으며, 언제든지 설정을 통해 방문 기록 수집을 중단할 수 있습니다.</p>
   <button type="button" onClick={()=>choose('yes')} style={{marginRight:8,padding:'6px 12px',border:'1px solid #76516C',borderRadius:6,background:'#76516C',color:'white'}}>허용</button>
   <button type="button" onClick={()=>choose('no')} style={{padding:'6px 12px',border:'1px solid #76516C',borderRadius:6}}>거부</button>
  </div>:<button type="button" onClick={()=>setOpen(true)} style={{textDecoration:'underline'}}>방문 통계 개인정보 설정</button>}
 </div>;
}
