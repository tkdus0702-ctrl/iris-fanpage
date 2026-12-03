"use client";

import { useSiteSettings } from "../../components/useSiteSettings";
import Link from "next/link";
import { members } from "../wiki-data";

import WikiShell from "./WikiShell";
import WikiSection from "./WikiSection";
import WikiContents from "./WikiContents";
import WikiInfobox from "./WikiInfobox";
import WikiCovers from "./WikiCovers";
import { useWikiCovers } from "./useWikiCovers";

// 하트 기준 위키 테마 (실제 퍼스널 컬러 정보는 변경하지 않음)
const memberThemes: Record<string, { color: string; light: string }> = {
  ira: { color: "#D98EAD", light: "#F8ECEF" },
  sangchu: { color: "#F4D35E", light: "#FFF6D6" },
  seon: { color: "#3E7363", light: "#E9F6E1" },
  rubit: { color: "#398BCB", light: "#E7F3FC" },
  sebek: { color: "#888888", light: "#EEEEF0" },
};

// 멤버별 시그니처 파일명 및 기타 안내 링크
const signatures: Record<string, number[]> = {
  ira: [124, 319, 472, 1424, 2824, 5124, 12424],
  sangchu: [147, 700, 1447, 2847, 5947, 12447],
  seon: [33, 135, 330, 535, 1435, 2835, 5735, 12435],
  rubit: [33, 330, 192, 500, 830, 942, 1492, 2892, 5792, 12492],
  sebek: [100, 130, 530, 818, 1000, 2830, 5730, 10000, 12430],
};

// GIF는 원본 애니메이션 유지
const gifSignatures: Record<string, number[]> = { seon: [33, 330] };

// 마지막 시그니처를 두 칸 너비로 표시하는 멤버
const fullWidthSignatures: Record<string, number[]> = {
  ira: [12424],
  sebek: [12430],
};

const fanImages: Record<string, string> = {
  sangchu: "/sangchu_sig/mojongfan.jpg",
  rubit: "/rubit_sig/rebel.png",
  sebek: "/sebek_sig/fan.png",
};

const ogqData: Record<string, { title: string; image: string; artworkId: string; caption?: string }> = {
  ira: { title: "캣시키콘", image: "/ira_sig/ogq.png", artworkId: "651acf5f368e9", caption: "나는이라 너는 캣시키" },
  rubit: { title: "안농 나는 루따기", image: "/rubit_sig/ogq.png", artworkId: "6278f88410ab0" },
  sebek: { title: "새백티콘", image: "/sebek_sig/ogq.jpg", artworkId: "6560527b0cfac" },
};

const memberGuideLinks: Record<string, { name: string; url: string }[]> = {
  ira: [
    { name: "프로필", url: "https://www.sooplive.com/station/star52/post/150911351" },
    { name: "규칙", url: "https://www.sooplive.com/station/star52/post/150902155" },
    { name: "룰렛 확률표", url: "https://weflab.com/user/lOPU2suSkmloYg" },
    { name: "공겜 저금통", url: "https://www.sooplive.com/station/star52/post/170711587" },
  ],
  sangchu: [
    { name: "방송 규칙", url: "https://www.sooplive.com/station/hiyam2411/post/182518453" },
    { name: "츄무위키", url: "https://www.sooplive.com/station/hiyam2411/post/197637569" },
    { name: "노래책", url: "https://sangchu-fanpage.vercel.app/songbook" },
  ],
  seon: [
    { name: "방송 규칙", url: "https://www.sooplive.com/station/seon12/post/169349519" },
    { name: "룰렛 안내", url: "https://www.sooplive.com/station/seon12/board/116889453" },
    { name: "노래책", url: "https://onestage.kr/@seon" },
    { name: "룰렛 확률표", url: "https://weflab.com/user/lOPU2suYmWZwaQ" },
  ],
  rubit: [
    { name: "노래책", url: "https://onestage.kr/@bluerabbit" },
    { name: "시참 규칙", url: "https://www.sooplive.com/station/bluerabbit01/post/171968007" },
    { name: "업보 시트지", url: "https://weflab-upbo-mvp.vercel.app/rubit" },
    { name: "룰렛 확률표", url: "https://weflab.com/user/lOPU2suSm2dv" },
  ],
  sebek: [
    { name: "방송 규칙", url: "https://www.sooplive.com/station/seharug/post/184047217" },
    { name: "노래책", url: "https://onestage.kr/@saebeag_/musicbook" },
    { name: "업보 시트지", url: "https://docs.google.com/spreadsheets/d/1I39RwKBbbc1QmeRkYIMKIcCnN8Bdw6RZqt78T8LxdCQ/edit?usp=sharing" },
    { name: "룰렛 확률표", url: "https://weflab.com/user/lOPU2suTlmVq" },
  ],
};

// ========================================
// 목차
// ========================================

const toc = [
  ["overview", "1. 개요"],
  ["broadcast", "2. 방송"],
  ["music", "3. 음악 활동"],
  ["fan", "4. 팬덤"],
  ["signature", "5. 시그니처 및 OGQ"],
  ["computer", "6. 컴퓨터 사양"],
  ["links", "7. 관련 링크"],
];

// ========================================
// 멤버별 위키 페이지
// ========================================

export default function MemberWiki({ id }: { id: string }) {
  const settings = useSiteSettings();
  const { songs: covers, status } = useWikiCovers();

  const base = members.find((x) => x.id === id);

  if (!base) return null;

  // 관리자 수정 정보 반영
  const m = {
    ...base,
    ...settings.members?.[id],
    ...memberThemes[id],
  };

  // 해당 멤버의 개인 및 유닛 커버곡
  const ogq = ogqData[id];
  const songs = covers.filter(
    (c) =>
      c.type !== "단체" &&
      c.artists.includes(base.name.replace("★", ""))
  );

  return (
    <WikiShell
      title={m.name}
      color={m.color}
      light={m.light}
    >

      {/* ========================================
          멤버 이동 버튼
      ======================================== */}

      <div className="mb-5 flex flex-wrap gap-2 text-sm">
        <Link
          href="/wiki"
          className="border px-3 py-1.5"
        >
          이리스 전체
        </Link>

        {members.map((x) => (
          <Link
            key={x.id}
            href={`/wiki/members/${x.id}`}
            className="border px-3 py-1.5"
            style={{
              background: memberThemes[x.id]?.light ?? x.light,
              color: x.id === "sangchu" ? "#80651F" : memberThemes[x.id]?.color ?? x.color,
              fontWeight: x.id === id ? 700 : 400,
            }}
          >
            {x.name}
          </Link>
        ))}
      </div>

      {/* ========================================
          목차 및 프로필 정보
      ======================================== */}

      <div className="grid items-start gap-6 md:grid-cols-[1fr_430px]">

        <div>
          {m.intro && (
            <blockquote className="mb-5 border-l-4 border-[var(--wiki-accent)] bg-[var(--wiki-light)] p-4">
              {m.intro}
            </blockquote>
          )}

          <WikiContents items={toc} />
        </div>

        <WikiInfobox
          name={m.name}
          english={m.english}
          image={m.image}
          rows={[
            ["활동명", `${m.name} (${m.english})`],

            ...m.profile,

            // 퍼스널 컬러
            [
              "퍼스널 컬러",
              <div key="palette" className="space-y-1">
                {m.colors.map((c) => (
                  <div
                    key={c}
                    className="flex items-center gap-2"
                  >
                    <span
                      className="h-4 w-4 border border-black/15"
                      style={{ background: c }}
                    />

                    {c}
                  </div>
                ))}

                {id === "rubit" && (
                  <p className="text-xs">
                    조합에 따라 변경
                  </p>
                )}
              </div>,
            ],

            // 관련 플랫폼
            [
              "관련 플랫폼",
              <div
                key="links"
                className="flex flex-wrap gap-2"
              >
                {m.links.map(([n, u]) => (
                  <a
                    key={u}
                    href={u}
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-[var(--wiki-accent)]"
                  >
                    {n} ↗
                  </a>
                ))}
              </div>,
            ],
          ]}
        />

      </div>

      {/* ========================================
          1. 개요
      ======================================== */}

      <WikiSection id="overview" title="1. 개요">

        <p>
          이리스(IRIS) 소속 버튜버. {m.description}
        </p>

        <Link
          href="/wiki"
          className="text-[var(--wiki-accent)] underline"
        >
          이리스 문서
        </Link>

      </WikiSection>

      {/* ========================================
          2. 방송
      ======================================== */}

      <WikiSection id="broadcast" title="2. 방송">

        {m.profile
          .filter(([k]) =>
            [
              "첫 방송일",
              "방송 시간",
              "휴방일",
              "인사말",
            ].includes(k)
          )
          .map(([k, v]) => (
            <p
              key={k}
              className="whitespace-pre-line"
            >
              <strong>{k}:</strong> {v}
            </p>
          ))}

      </WikiSection>

      {/* ========================================
          3. 음악 활동
      ======================================== */}

      <WikiSection id="music" title="3. 음악 활동">

        <WikiCovers songs={songs} />

        <p className="mt-3 text-xs text-gray-500">
          {status === "loading"
            ? "커버곡 불러오는 중…"
            : status === "error"
              ? "영상 연동 실패: 잠시 후 새로고침해 주세요."
              : "공식 채널 기준 개인·유닛 커버이며 단체곡은 이리스 전체 문서에서 확인할 수 있습니다."}
        </p>

      </WikiSection>

      {/* ========================================
          4. 팬덤
      ======================================== */}

      <WikiSection id="fan" title="4. 팬덤">

        <p>{m.fan}</p>
        {fanImages[id] && (
          <div className="mx-auto mt-5 max-w-[700px]">
            <img
              src={fanImages[id]}
              alt={`${m.name} 팬덤 ${m.fan}`}
              className="block h-auto w-full"
              loading="lazy"
            />
            <p className="mt-2 text-center text-sm font-bold">{m.fan}</p>
          </div>
        )}

      </WikiSection>

      {/* ========================================
          5. 시그니처 및 OGQ
      ======================================== */}

      <WikiSection
        id="signature"
        title="5. 시그니처 및 OGQ"
      >

        {/* 멤버별 시그니처 및 OGQ */}

        {signatures[id] ? (
          <div className="mx-auto max-w-[800px]">

            {id === "rubit" && (
              <p className="mb-4 text-center text-sm">
                <a href="https://www.sooplive.com/station/bluerabbit01/post/187525801" target="_blank" rel="noopener noreferrer" className="underline text-[var(--wiki-accent)]">
                  시그니처 풍 ↗
                </a>
              </p>
            )}
            {/* 별풍선 시그니처 */}

            <div className="grid grid-cols-2 gap-1">

              {signatures[id].map((amount) => (
                <div
                  key={amount}
                  className={
                    fullWidthSignatures[id]?.includes(amount)
                      ? "col-span-2"
                      : ""
                  }
                >
                  <img
                    src={`/${id}_sig/${amount}.${gifSignatures[id]?.includes(amount) ? "gif" : "png"}`}
                    alt={`${amount}개 시그니처`}
                    className="block h-auto w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}

            </div>

            {/* 시그니처와 OGQ 구분선 */}

            {ogq && (
              <>
                <hr className="my-8 border-[#E5CCDD]" />

                {/* 멤버 OGQ 이모티콘 */}

                <div className="text-center">

                  <h3 className="font-bold">
                    {ogq.title}
                  </h3>

                  <p className="mt-1 text-sm">
                    <strong>이모티콘</strong>

                    {" [ "}

                    <a
                      href={`https://ogqmarket.sooplive.com/emoticon/${ogq.artworkId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4267B2] underline"
                    >
                      SOOP
                    </a>

                    {" / "}

                    <a
                      href={`https://ogqmarket.naver.com/artworks/sticker/detail?artworkId=${ogq.artworkId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4267B2] underline"
                    >
                      네이버 카페
                    </a>

                    {" ]"}
                  </p>

                  <img
                    src={ogq.image}
                    alt={ogq.title}
                    className="mx-auto mt-5 block h-auto w-full"
                    loading="lazy"
                  />

                  {ogq.caption && (
                    <p className="mt-4 text-sm font-bold">{ogq.caption}</p>
                  )}

                </div>
              </>
            )}

          </div>
        ) : (

          /* 나머지 멤버의 시그니처 및 OGQ */

          <>
            <p>{m.signature}</p>

            <p className="text-xs text-gray-500">
              이미지 및 개별 주소는 추후 추가 예정입니다.
            </p>
          </>

        )}

      </WikiSection>

      {/* ========================================
          6. 컴퓨터 사양
      ======================================== */}

      <WikiSection
        id="computer"
        title="6. 컴퓨터 사양"
      >

        {m.equipment.map((e) => (
          <div key={e.name} className="mb-5">

            <h3 className="mb-2 font-bold">
              {e.name}
            </h3>

            <table className="w-full border-collapse text-sm">
              <tbody>

                {e.specs.map(([k, v]) => (
                  <tr key={k}>

                    <th className="w-28 border border-black/10 bg-[var(--wiki-light)] p-3">
                      {k}
                    </th>

                    <td className="break-words border border-black/10 p-3">
                      {v}
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>

          </div>
        ))}

      </WikiSection>

      {/* ========================================
          7. 관련 링크
      ======================================== */}

      <WikiSection id="links" title="7. 관련 링크">
        {/* 공식 플랫폼과 기타 안내는 동일한 버튼 디자인 사용 */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {m.links.map(([n, u]) => (
            <a
              key={u}
              href={u}
              target="_blank"
              rel="noopener noreferrer"
              className="border px-4 py-3 text-center text-sm font-medium transition hover:opacity-70"
              style={{
                  borderColor: "var(--wiki-header, var(--wiki-accent))",
                  backgroundColor: "var(--wiki-light)",
                  color: "#443747",
                }}
            >
              {n} ↗
            </a>
          ))}
        </div>

        <h3 className="mb-3 mt-5 font-bold">기타 안내</h3>
        {memberGuideLinks[id] ? (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {memberGuideLinks[id].map((guide) => (
              <a
                key={guide.name}
                href={guide.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border px-4 py-3 text-center text-sm font-medium transition hover:opacity-70"
                style={{
                  borderColor: "var(--wiki-header, var(--wiki-accent))",
                  backgroundColor: "var(--wiki-light)",
                  color: "#443747",
                }}
              >
                {guide.name} ↗
              </a>
            ))}
          </div>
        ) : (
          <>
            <ul className="list-disc pl-5">
              {m.guides.map((g) => <li key={g}>{g}</li>)}
            </ul>
            <p className="text-xs text-gray-500">
              개별 안내 주소가 제공되지 않은 항목은 링크 없이 표시합니다.
            </p>
          </>
        )}
      </WikiSection>

    </WikiShell>
  );
}