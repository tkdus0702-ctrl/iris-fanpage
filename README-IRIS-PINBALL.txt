IRIS Pinball / Games 설치
이 ZIP을 iris-fanpage 루트에 압축 해제합니다.
node .\apply-iris-pinball.cjs
npm.cmd run build
npm.cmd run dev
/games 및 /games/pinball 을 확인합니다.
기존 멤버 이미지 /ira.png, /sangchu.png, /seon.png, /rubit.png, /sebek.png 사용.
기존 Navbar에 Games 메뉴만 추가합니다. 데이터베이스, 로그인, 환경 변수 변경 없음.
참고: https://github.com/lazygyu/roulette (게임 방식만 참고; 원본 소스 복제 없음).
독립 구현: 고정 시간 간격 원형 충돌, 선분 장애물, 회전 선분, 구슬 간 충돌.
Node 물리 시뮬레이션 검증: node public/iris-pinball/test.mjs
게임은 방송용 재미 목적의 무작위 경주이며 공정성에 대한 통계적 보증이나 공식 추첨 인증은 제공하지 않습니다.
