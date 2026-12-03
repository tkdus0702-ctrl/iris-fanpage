"use client";
import IrisHomeInquiry from "./components/IrisHomeInquiry";

import IrisNavbar from "./components/IrisNavbar";
import {useSiteSettings} from "./components/useSiteSettings";

import Image from "next/image";
import { IrisAnniversaries, IrisMemberLive, IrisCoverCollage, IrisLatestShorts, IrisLiveProvider } from "./components/IrisHomeExtras";

const members = [
  {
    name: "이라",
    image: "/ira.png",
    nameColor: "#D98EAD",
    description: "영원한 큐트 허당 리더",
    colors: ["#F7DDD6", "#3E223A"],
    background: "#F8ECEF",
    links: [
      {
        type: "soop",
        label: "SOOP",
        href: "https://www.sooplive.com/station/star52",
        background: "#F7DDD6",
        foreground: "#3E223A",
      },
      {
        type: "youtube",
        label: "YouTube",
        href: "https://www.youtube.com/channel/UC4fJqaP880wnBH3fzEsgW_Q",
        background: "#3E223A",
        foreground: "#FFFFFF",
      },
    ],
  },
  {
    name: "유상츄",
    image: "/sangchu.png",
    nameColor: "#B69A28",
    description: "내가 들떴었나봐.. 들뜬 상츄",
    colors: ["#4EA089", "#EDB2B1"],
    background: "#F8F2D2",
    links: [
      {
        type: "soop",
        label: "SOOP",
        href: "https://www.sooplive.com/station/hiyam2411",
        background: "#4EA089",
        foreground: "#FFFFFF",
      },
      {
        type: "youtube",
        label: "YouTube",
        href: "https://www.youtube.com/@유상츄-u",
        background: "#EDB2B1",
        foreground: "#59495A",
      },
      {
        type: "web",
        label: "팬사이트",
        href: "https://sangchu-fanpage.vercel.app/",
        background: "#F8F2D2",
        foreground: "#927C28",
      },
    ],
  },
  {
    name: "세온",
    image: "/seon.png",
    nameColor: "#3E7363",
    description: "우리 팀의 중심! 사랑스러운 노력파 메인보컬",
    colors: ["#E6FCCE", "#3E7363", "#151515"],
    background: "#E9F6E1",
    links: [
      {
        type: "soop",
        label: "SOOP",
        href: "https://www.sooplive.com/station/seon12",
        background: "#E6FCCE",
        foreground: "#3E7363",
      },
      {
        type: "youtube",
        label: "YouTube",
        href: "https://www.youtube.com/@세온-seon",
        background: "#3E7363",
        foreground: "#FFFFFF",
      },
    ],
  },
  {
    name: "루빗",
    image: "/rubit.png",
    nameColor: "#398BCB",
    description: "최고 똑순이 귀요미 우주토끼",
    colors: ["#52B0FF", "#9DBEDB", "#F4D06F"],
    background: "#E7F3FC",
    links: [
      {
        type: "soop",
        label: "SOOP",
        href: "https://www.sooplive.com/station/bluerabbit01",
        background: "#52B0FF",
        foreground: "#FFFFFF",
      },
      {
        type: "youtube",
        label: "YouTube",
        href: "https://www.youtube.com/@루빗_0",
        background: "#9DBEDB",
        foreground: "#25465F",
      },
      {
        type: "vod",
        label: "다시보기",
        href: "https://www.youtube.com/@bluerabbit0830",
        background: "#F4D06F",
        foreground: "#685522",
      },
    ],
  },
  {
    name: "류새백",
    image: "/sebek.png",
    nameColor: "#888888",
    description: "꼬순내 나는 강아지 같은 음색 GOAT",
    colors: ["#FFFFFF", "#BDBDBD", "#191919"],
    background: "#EEEEF0",
    links: [
      {
        type: "soop",
        label: "SOOP",
        href: "https://www.sooplive.com/station/seharug",
        background: "#FFFFFF",
        foreground: "#191919",
      },
      {
        type: "youtube",
        label: "YouTube",
        href: "https://www.youtube.com/@saebeag__0",
        background: "#BDBDBD",
        foreground: "#191919",
      },
    ],
  },
];

const channels = [
  {
    title: "IRIS Cover",
    subtitle: "이리스 공식 노래 커버 채널",
    symbol: "♫",
    href: "https://www.youtube.com/@IRISLove1004",
  },
  {
    title: "우당탕탕 이리스",
    subtitle: "이리스 게임 및 영상 채널",
    symbol: "▶",
    href: "https://www.youtube.com/@우당탕탕이리스",
  },
  {
    title: "IRIS Fan Cafe",
    subtitle: "이리스 공식 팬카페",
    symbol: "N",
    href: "https://cafe.naver.com/iris2514",
  },
  {
    title: "IRIS X",
    subtitle: "이리스 공식 X 계정",
    symbol: "𝕏",
    href: "https://x.com/seon29613",
  },
];

export default function Home() {
  const settings=useSiteSettings();
  return (
    <IrisLiveProvider>
    <main className="min-h-screen bg-[#FCF9FB] text-[#443747]">

      {/* Navigation */}
      <IrisNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F9F1F6] via-[#F3E6EF] to-[#E5CCDD]">

        <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-white/40 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#D8B9D0]/40 blur-3xl" />

        <div className="relative mx-auto grid min-h-[490px] max-w-[1400px] items-center gap-10 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-16">

          <div className="max-w-xl">

            <p className="mb-5 text-xs font-bold tracking-[0.35em] text-[#A17D99]">
              VIRTUAL COVER CREW
            </p>

            <h1 className="text-6xl font-black tracking-[-0.06em] sm:text-8xl">
              <span className="text-[#B68DA9]">
                IRIS.
              </span>
            </h1>

            <div className="mt-7 h-[3px] w-14 rounded-full bg-[#C6A1BC]" />

            <p className="mt-7 text-base leading-8 text-[#796879] sm:text-lg">
              {settings.homeIntro ?? <>무지개처럼 다양한 색을 가진<br />버튜버 커버팀, 이리스(IRIS)입니다.</>}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">

              <a
                href="/wiki"
                className="rounded-full bg-[#A77C9B] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#A77C9B]/20 transition hover:-translate-y-1 hover:bg-[#8F6684]"
              >
                About IRIS →
              </a>

            </div>
          </div>

          {/* IRIS Main Image */}
          <div className="relative mx-auto flex aspect-[5/4] w-full max-w-[520px] items-center justify-center">

            <div className="absolute inset-5 rotate-[-5deg] rounded-[3rem] border border-white/70 bg-white/25" />

            <div className="absolute inset-5 rotate-[5deg] rounded-[3rem] border border-white/70" />

            <div className="relative flex h-[85%] w-[90%] items-center justify-center overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/45 shadow-xl shadow-[#A77C9B]/10 backdrop-blur-sm">

              <Image
                src={settings.heroImage || "/IRIS.png"}
                alt="IRIS 단체 사진"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 520px"
                className="object-contain p-5 transition-transform duration-500 hover:scale-105"
              />

            </div>
          </div>

        </div>
      </section>

      {/* IRIS Introduction */}
      <section className="mx-auto max-w-[1100px] px-6 py-20 sm:px-10">

        <div className="mt-12 grid gap-4 sm:grid-cols-2">

          <div className="rounded-3xl border border-[#EDE3EB] bg-white p-7 text-center shadow-sm">

            <p className="text-xs font-bold tracking-[0.2em] text-[#B68DA9]">
              UNOFFICIAL BEGINNING
            </p>

            <p className="mt-3 text-3xl font-black text-[#76516C]">
              2025.10.20
            </p>

            <p className="mt-2 text-xs text-[#A192A0]">
              비공식 첫 시작
            </p>

          </div>

          <div className="rounded-3xl border border-[#E5CCDD] bg-[#F8F0F6] p-7 text-center shadow-sm">

            <p className="text-xs font-bold tracking-[0.2em] text-[#A77C9B]">
              OFFICIAL BEGINNING
            </p>

            <p className="mt-3 text-3xl font-black text-[#76516C]">
              2026.01.01
            </p>

            <p className="mt-2 text-xs text-[#A192A0]">
              공식 첫 시작
            </p>

          </div>

        </div>
      </section>

      <IrisAnniversaries />

      {/* Members */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10">

          <div className="mb-12 text-center">

            <h2 className="mt-3 text-3xl font-black text-[#624C60] sm:text-4xl">
              Meet the Members
            </h2>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {members.map((base) => { const custom=settings.members?.[base.image.slice(1,-4)]; const member={...base,image:custom?.image??base.image,description:custom?.description??base.description}; return (
              <div
                key={member.name}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#EDE3EB] bg-white shadow-sm transition duration-300 hover:shadow-lg hover:shadow-[#B68DA9]/10"
              >

                {/* 멤버 사진 */}
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden"
                  style={{
                    backgroundColor: member.background,
                  }}
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* 멤버 소개 */}
                <div className="flex flex-1 flex-col p-5">

                  <h3
                    className="text-2xl font-black"
                    style={{
                      color: member.nameColor,
                    }}
                  >
                    {member.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#928491]">
                    {member.description}
                  </p>

                  <IrisMemberLive id={member.links.find(link => link.type === "soop")!.href.split("/").pop()!} />

                  {/* 퍼스널 컬러 채널 버튼 */}
                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap items-center gap-4 border-t border-[#F1EAF0] pt-4">

                      {member.links.map((link) => (
                        <a
                          key={link.type}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`${member.name} ${link.label}`}
                          aria-label={`${member.name} ${link.label}`}
                          className="group/link flex flex-col items-center gap-1.5"
                        >

                          {/* 퍼스널 컬러 원형 아이콘 */}
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/5 shadow-sm transition-all duration-300 group-hover/link:-translate-y-1 group-hover/link:scale-110 group-hover/link:shadow-md"
                            style={{
                              backgroundColor: link.background,
                              color: link.foreground,
                            }}
                          >

{/* SOOP 로고 */}
{link.type === "soop" && (
  <svg
    viewBox="0 0 380 216"
    className="h-auto w-6"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="
        M190 36
        C168 12 141 0 108 0
        C48 0 0 48 0 108
        C0 168 48 216 108 216
        C141 216 168 203 190 180
        C212 203 239 216 272 216
        C332 216 380 168 380 108
        C380 48 332 0 272 0
        C239 0 212 12 190 36
        Z

        M108 52
        C130 52 143 62 158 78
        C176 98 204 98 222 78
        C237 62 250 52 272 52
        C303 52 327 77 327 108
        C327 139 303 164 272 164
        C250 164 237 154 222 138
        C204 118 176 118 158 138
        C143 154 130 164 108 164
        C77 164 53 139 53 108
        C53 77 77 52 108 52
        Z
      "
    />
  </svg>
)}

                            {/* YouTube 아이콘 */}
                            {link.type === "youtube" && (
                              <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="h-5 w-5"
                                aria-hidden="true"
                              >
                                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                              </svg>
                            )}

                            {/* 팬사이트 아이콘 */}
                            {link.type === "web" && (
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-5 w-5"
                                aria-hidden="true"
                              >
                                <circle cx="12" cy="12" r="9" />
                                <ellipse cx="12" cy="12" rx="4" ry="9" />
                                <path d="M3 12h18" />
                              </svg>
                            )}

                            {/* 다시보기 아이콘 */}
                            {link.type === "vod" && (
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-5 w-5"
                                aria-hidden="true"
                              >
                                <path d="M3 11a9 9 0 1 1 2.5 7" />
                                <path d="M3 4v7h7" />
                                <path
                                  d="M10 8.5l6 3.5-6 3.5z"
                                  fill="currentColor"
                                  stroke="none"
                                />
                              </svg>
                            )}

                          </div>

                          {/* 플랫폼 이름 */}
                          <span className="text-[10px] font-medium tracking-tight text-[#928491] transition-colors group-hover/link:text-[#76516C]">
                            {link.label}
                          </span>

                        </a>
                      ))}

                    </div>
                  </div>

                </div>
              </div>
            ); })}

          </div>

          <div className="mt-9 text-center">
            <a
              href="/wiki"
              className="inline-flex items-center gap-2 rounded-full border border-[#E5CCDD] px-6 py-3 text-sm font-bold text-[#94738D] transition hover:bg-[#F8F0F6]"
            >
              멤버 상세 정보 보기
              <span>→</span>
            </a>
          </div>

        </div>
      </section>

      {/* Covers */}
      <section className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10">

        <div className="grid items-center gap-8 rounded-[2rem] bg-gradient-to-br from-[#F7EDF4] to-[#E5CCDD] p-6 sm:p-12 lg:grid-cols-[0.8fr_1.2fr]">

          {/* 커버곡 소개 */}
          <div>

            <p className="text-xs font-bold tracking-[0.3em] text-[#A17D99]">
              IRIS COVER
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#76516C]">
              다양한 목소리로
              <br />
              완성하는 커버곡
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#796879]">
              단체곡부터 개인곡, 유닛곡까지.
              <br />
              멤버들의 개성과 조합이 담긴
              <br />
              IRIS의 다양한 노래를 만나보세요.
            </p>

            {/* 공식 커버 채널 연결 */}
            <a
              href="https://www.youtube.com/@IRISLove1004/videos"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#A77C9B] px-6 py-3.5 text-sm font-medium tracking-wide text-white shadow-md shadow-[#A77C9B]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#8F6684] hover:shadow-lg"
            >

              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5 shrink-0"
                aria-hidden="true"
              >
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
              </svg>

              <span>IRIS Cover on YouTube</span>

              <span className="text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>

            </a>

          </div>

          <IrisCoverCollage />

        </div>
      </section>

      <IrisLatestShorts />

      {/* Official Channels */}
      <section className="bg-[#F4EDF3]">

        <div className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10">

          <div className="mb-12">


            <h2 className="mt-3 text-3xl font-black text-[#624C60]">
              IRIS Official Channels
            </h2>

            <p className="mt-4 text-sm text-[#928491]">
              이리스의 공식 채널과 소식을 확인해 보세요.
            </p>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {channels.map((channel) => (

              <a
                key={channel.title}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-2xl border border-[#E9DCE7] bg-white p-6 transition hover:-translate-y-1 hover:border-[#CDAEC6] hover:shadow-lg hover:shadow-[#B68DA9]/10"
              >

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F1E4EF] text-2xl font-black text-[#A77C9B] transition group-hover:bg-[#E5CCDD]">
                  {channel.symbol}
                </div>

                <div className="min-w-0 flex-1">

                  <h3 className="font-bold text-[#624C60]">
                    {channel.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#A192A0]">
                    {channel.subtitle}
                  </p>

                </div>

                <span className="text-lg text-[#B68DA9] transition-transform group-hover:translate-x-1">
                  ↗
                </span>

              </a>

            ))}

          </div>

        </div>
      </section>

      {/* Wiki Link */}
      <section className="mx-auto max-w-[1100px] px-6 py-20 text-center sm:px-10">

        <p className="text-xs font-bold tracking-[0.3em] text-[#B68DA9]">
          MORE ABOUT IRIS
        </p>

        <h2 className="mt-3 text-3xl font-black text-[#624C60]">
          IRIS를 더 자세히 알고 싶다면?
        </h2>

        <p className="mt-4 text-sm leading-7 text-[#928491]">
          멤버들의 상세 프로필과 활동 기록,
          <br />
          커버곡 목록과 특별한 안내를 위키에서 확인할 수 있습니다.
        </p>

        <a
          href="/wiki"
          className="mt-7 inline-flex rounded-full border border-[#D9BFD3] px-8 py-3.5 text-sm font-bold text-[#94738D] transition hover:bg-[#F8F0F6]"
        >
          Iris Wiki 바로가기 →
        </a>

      </section>

      {/* Footer */}
      <IrisHomeInquiry />
      <footer className="border-t border-[#EDE3EB] bg-white px-6 py-10 text-center">

        <p className="text-xl font-black tracking-[0.2em] text-[#B68DA9]">
          IRIS.
        </p>

        <p className="mt-3 text-xs text-[#AA9DAA]">
          A fan-made page dedicated to IRIS.
        </p>

        <p className="mt-2 text-[10px] text-[#C2B7C1]">
          This is an unofficial fan page.
        </p>

      </footer>

    </main>
    </IrisLiveProvider>
  );
}
