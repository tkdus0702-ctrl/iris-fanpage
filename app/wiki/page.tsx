'use client';
import {useSiteSettings} from '../components/useSiteSettings';
import Link from 'next/link';
import WikiShell from './components/WikiShell';
import WikiSection from './components/WikiSection';
import WikiContents from './components/WikiContents';
import WikiInfobox from './components/WikiInfobox';
import WikiMembers from './components/WikiMembers';
import WikiCovers from './components/WikiCovers';
import {useWikiCovers} from './components/useWikiCovers';
import {members,channels,source} from './wiki-data';
const toc=[['overview','1. 개요'],['members','2. 멤버'],['history','3. 연혁'],['music','4. 음악 활동'],['group','4.1. 단체 커버'],['solo','4.2. 개인 커버'],['unit','4.3. 유닛 커버'],['thanks','5. 스페셜 땡스'],['channels','6. 공식 채널'],['related','7. 관련 문서 및 출처']];
export default function WikiPage(){const settings=useSiteSettings();const {songs:covers,status}=useWikiCovers();return <WikiShell title="이리스 (IRIS)"><div className="mb-5 flex flex-wrap gap-2 text-sm">
  <Link
    href="/wiki"
    className="border px-3 py-1.5"
    style={{ fontWeight: 700 }}
  >
    이리스 전체
  </Link>

  {members.map((x) => (
    <Link
      key={x.id}
      href={`/wiki/members/${x.id}`}
      className="border px-3 py-1.5"
      style={{
        background: x.light,
        color: x.color,
        fontWeight: 400,
      }}
    >
      {x.name}
    </Link>
  ))}
</div><div className="grid items-start gap-6 md:grid-cols-[1fr_430px]"><WikiContents items={toc}/><WikiInfobox name="이리스" english="IRIS" image={settings.heroImage||"/IRIS.png"} rows={[[ '비공식 첫 시작','2025년 10월 20일'],['공식 첫 시작','2026년 1월 1일'],['활동','버튜버 커버팀'],['리더','이라'],['멤버',<div key="members" className="flex flex-wrap gap-2">{members.map(m=><Link key={m.id} href={`/wiki/members/${m.id}`} className="underline" style={{color:m.color}}>{m.name}</Link>)}</div>],['대표색',<span key="color" className="inline-flex items-center gap-2"><span className="h-4 w-4 bg-[#E5CCDD] border"/>#E5CCDD</span>]]}/></div><WikiSection id="overview" title="1. 개요"><p className="whitespace-pre-line">{settings.wikiIntro??"무지개처럼 다양한 색을 가진 버튜버 커버팀, 이리스(IRIS)입니다."}</p></WikiSection><WikiSection id="members" title="2. 멤버"><WikiMembers/></WikiSection><WikiSection id="history" title="3. 연혁"><ul className="list-disc pl-5 space-y-2"><li>2025년 10월 20일 — 첫 합방 및 커버팀 소개, 비공식 첫 시작</li><li>2026년 1월 1일 — 공식 첫 시작</li><li>1월 1일 — 새 멤버 루빗 합류</li><li>11월 1일 — 새 멤버 유상츄 합류</li></ul></WikiSection><WikiSection id="music" title="4. 음악 활동"><p>{status==='loading'?'커버곡 불러오는 중…':status==='error'?'영상 연동 실패: 잠시 후 새로고침해 주세요.':'공식 커버 채널과 연동된 영상 목록입니다.'}</p>{(['단체','개인','유닛'] as const).map((t,i)=><WikiSection key={t} id={['group','solo','unit'][i]} title={`4.${i+1}. ${t} 커버`}><WikiCovers songs={covers.filter(c=>c.type===t)}/></WikiSection>)}</WikiSection><WikiSection id="thanks" title="5. 스페셜 땡스"><p>이리스 멤버 방송에서 500개 이상의 후원을 한 후 “스페셜 땡스 해주세요.”라고 요청하면 해당 커버곡 영상 엔딩 크레딧에 닉네임을 기재합니다.</p><ul className="my-3 list-disc pl-5"><li>참여 멤버에게 후원해야 적용됩니다.</li><li>개인 커버 또는 제작 중인 유닛 커버에 적용됩니다.</li><li>원하는 커버곡이 있다면 해당 곡을 지정해 요청할 수 있습니다.</li></ul><p>후원금은 커버곡 제작, 방송 장비, 콘텐츠 퀄리티 향상 등 이리스 발전을 위해 사용됩니다. 공지 내용은 운영 상황에 따라 변경될 수 있습니다.</p></WikiSection><WikiSection id="channels" title="6. 공식 채널"><ul className="space-y-2">{channels.map(([n,u])=><li key={u}><a href={u} target="_blank" rel="noreferrer" className="text-[var(--wiki-accent)] underline">{n} ↗</a></li>)}</ul></WikiSection><WikiSection id="related" title="7. 관련 문서"><ul className="space-y-2">{members.map(m=><li key={m.id}><Link className="underline" href={`/wiki/members/${m.id}`}>{m.name}</Link></li>)}<li><a href={source} target="_blank" rel="noreferrer" className="underline">이리스 안내 — 공식 팬카페 ↗</a></li></ul></WikiSection></WikiShell>}
