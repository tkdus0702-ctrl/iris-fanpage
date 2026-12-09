import type {Metadata} from 'next';
import Link from 'next/link';
import IrisNavbar from '../components/IrisNavbar';
import styles from './patch-notes.module.css';
export const metadata:Metadata={title:'패치노트',description:'이리스 팬페이지의 업데이트 및 새로운 콘텐츠 안내'};
const releases=[
 {
  "version": "1.5.0",
  "title": "IRIS 퍼즐 게임 업데이트",
  "date": "2026.12.10",
  "intro": "이리스 멤버들과 함께 즐길 수 있는 두 가지 새로운 퍼즐 게임이 추가되었습니다!",
  "groups": [
    {
      "title": "IRIS 꿀잠 지키기 (지뢰찾기)",
      "items": [
        "잠든 이리스 멤버들을 깨우지 않고 안전한 칸을 찾아가는 지뢰찾기 게임",
        "멤버별 신규 수면 도트 이미지 적용",
        "초급·중급·고급 3가지 난이도 및 난이도별 클리어 시간 리더보드 지원"
      ]
    },
    {
      "title": "IRIS DOKU (이리스도쿠)",
      "items": [
        "가로줄·세로줄·구역의 규칙에 맞게 멤버를 배치하는 논리 퍼즐 게임",
        "멤버별 신규 SD 얼굴 도트 이미지 및 균등 등장 시스템 적용",
        "입문부터 마스터까지 6가지 난이도, 총 480개의 기본 퍼즐 제공",
        "모든 난이도에서 초기 배치 없이 플레이 가능",
        "자동 X 표시, 실행 취소 및 난이도별 클리어 시간 리더보드 지원"
      ]
    },
    {
      "title": "기존 게임 개선",
      "items": [
        "핀볼 당첨 방식에 첫 번째, 마지막, 특정 순위 및 복수 순위 지정 추가",
        "수박게임·2048·메모리·컬러타일·슬라이딩 퍼즐의 도트 캐릭터 활용 확대",
        "컬러타일 격자 표시 및 일부 게임 카드 디자인 개선",
        "신규 게임 통합 리더보드 연동"
      ]
    }
  ]
},

 {version:'1.4.0',title:'IRIS 컬러타일',date:'2026.12.05',groups:[{title:'신규 기능',items:['멤버 사진을 활용한 컬러타일 게임 추가','200개 타일과 120초 제한 시간','개인 최고 기록 및 게임별·통합 리더보드','PC 및 모바일 터치 지원']}]},
 {version:'1.3.0',title:'IRIS 무한의 계단',date:'2026.12.05',groups:[{title:'신규 기능',items:['IRIS 무한의 계단 추가','멤버 5종 도트 캐릭터 및 선택 기능','키보드 사용자 지정 키와 마우스·모바일 터치 조작','개인 최고 기록, 게임별 랭킹 및 통합 리더보드']},{title:'개선 사항',items:['멤버별 일 평균 다시보기 길이 계산 개선']}]},
 {version:'1.2.0',title:'문의 시스템 업데이트',date:'2026.12.04',groups:[
  {title:'신규 기능',items:['문의하기 페이지 추가','데이터 오류 신고, 기능 제안, 게임 관련 문의, 기타 문의 지원','내 문의 내역 및 답변 확인 기능 추가','HOME 하단 문의하기 전용 섹션 추가','전체 페이지 하단 문의하기 바로가기 추가','패치노트 페이지 및 하단 바로가기 추가']},
  {title:'개선 사항',items:['사이트 이용 편의성 및 안정성 개선']}]},
 {version:'1.1.0',title:'IRIS GAME CENTER',date:'2026.12.04',intro:'이리스 멤버들과 함께 즐길 수 있는 게임센터가 추가되었습니다!',groups:[
  {title:'신규 게임 6종',items:['IRIS Pinball — 두 가지 테마의 마블 룰렛','IRIS 수박게임 — 멤버 캐릭터를 합체시키는 11단계 퍼즐','IRIS 2048 — 이리스 멤버들과 함께하는 숫자 합체 퍼즐','IRIS Memory — 총 10개 스테이지의 카드 짝 맞추기','이리스팡 — 3분 동안 진행되는 매치3 점수 경쟁','IRIS Sliding Puzzle — 7종의 이미지와 3가지 난이도를 지원하는 4×4 퍼즐']},
  {title:'공통 기능',items:['개인 최고 기록 및 게임별 리더보드 추가 (핀볼 제외)','통합 리더보드 추가','슬라이딩 퍼즐 난이도별 순위 경쟁','PC 및 모바일 플레이 지원','Coming Soon 영역 추가']}]},
 {version:'1.0.1',title:'사이트 최적화 및 편의성 개선',date:'2026.12.04',groups:[{title:'개선 사항',items:['방송 및 공지사항 데이터 동기화 개선','커버 및 쇼츠 영상 불러오기 성능 개선','페이지 로딩 속도 및 데이터 조회 최적화','Google 및 네이버 검색엔진 최적화','SNS 공유 화면 및 사이트 대표 이미지 개선','개인정보 보호 및 이용 안정성 개선','기타 오류 수정']}]},
 {version:'1.0.0',title:'IRIS FANPAGE OPEN',date:'2026.12.04',intro:'이리스 비공식 팬페이지가 정식으로 공개되었습니다!',groups:[
 {title:'주요 콘텐츠',items:['Home — 이리스 종합 소개 및 멤버별 방송국 안내','Iris Wiki — 이리스와 멤버별 상세 정보','Covers — 공식 커버 영상 모음','Shorts — 공식 쇼츠 영상 모음','Notice — SOOP 및 공식 팬카페 공지사항 모음','Statistics — 멤버별 방송 통계']},
 {title:'기타 기능',items:['멤버별 실시간 방송 상태 확인','공식 채널 및 관련 팬페이지 바로가기','이리스 대표 컬러 기반 디자인','PC 및 모바일 반응형 인터페이스']}]}
];
export default function Page(){return <main className={styles.page}><IrisNavbar/><div className={styles.container}><Link href="/" className={styles.back}>← 홈으로</Link><header className={styles.hero}><p className={styles.eyebrow}>IRIS FANPAGE / UPDATES</p><h1>Patch Notes.</h1><p>이리스 팬페이지의 새로운 기능과 개선 사항을 확인하세요.</p><span className={styles.version}>현재 버전 v{releases[0].version}</span></header><div className={styles.timeline}>{releases.map((release,index)=><article key={release.version} className={styles.release} id={'v'+release.version}><header className={styles.heading}><div className={styles.meta}><span className={styles.version}>v{release.version}</span>{index===0&&<span className={styles.latest}>LATEST</span>}<time dateTime={release.date.replace(/\./g,'-')}>{release.date}</time></div><h2>{release.title}</h2></header>{release.intro&&<p className={styles.intro}>{release.intro}</p>}{release.groups.map(group=><section key={group.title} className={styles.group}><h3>{group.title}</h3><ul>{group.items.map(item=><li key={item}>{item}</li>)}</ul></section>)}</article>)}</div></div></main>}
