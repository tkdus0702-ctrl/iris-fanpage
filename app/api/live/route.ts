import { NextResponse } from 'next/server';
const ids=['star52','hiyam2411','seon12','seharug','bluerabbit01'];
export async function GET(){
 const members=await Promise.all(ids.map(async id=>{try{
 const r=await fetch('https://live.sooplive.com/afreeca/player_live_api.php?bjid='+id,{method:'POST',body:new URLSearchParams({bid:id,type:'live',player_type:'html5'}),signal:AbortSignal.timeout(8000),next:{revalidate:60}});
 if(!r.ok)throw Error(); const {CHANNEL:c}=await r.json(); if(!c||c.RESULT===undefined)throw Error();
 const result=Number(c.RESULT); const status=result===1&&c.BNO?'live':result===0&&!c.BNO?'offline':'unknown';
 return {id,status,title:status==='live'?String(c.TITLE??''):null,viewers:null,url:'https://play.sooplive.com/'+id};
 }catch{return {id,status:'unknown',title:null,viewers:null,url:'https://play.sooplive.com/'+id};}}));
 return NextResponse.json({members},{headers:{'Cache-Control':'public, s-maxage=60, stale-while-revalidate=30'}});
}
