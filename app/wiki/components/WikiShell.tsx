import IrisNavbar from "../../components/IrisNavbar";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

// 헤더 배경과 글자색을 분리 (하트 기준 위키 테마)
const palettes: Record<string, { header: string; text: string; light: string }> = {
  "#D98EAD": { header: "#F2B5CD", text: "#854060", light: "#F8ECEF" },
  "#B69A28": { header: "#F4D35E", text: "#80651F", light: "#FFF6D6" },
  "#F4D35E": { header: "#F4D35E", text: "#80651F", light: "#FFF6D6" },
  "#3E7363": { header: "#B7DDA9", text: "#3E7363", light: "#E9F6E1" },
  "#888888": { header: "#E0E0E3", text: "#555555", light: "#EEEEF0" },
  "#398BCB": { header: "#A9D5F5", text: "#286394", light: "#E7F3FC" },
};

export default function WikiShell({
  title,
  color = "#76516C",
  light = "#F1E4EF",
  children,
}: {
  title: string;
  color?: string;
  light?: string;
  children: ReactNode;
}) {
  const palette = palettes[color.toUpperCase()];
  const theme = {
    "--wiki-accent": palette?.text ?? color,
    "--wiki-light": palette?.light ?? light,
    "--wiki-header": palette?.header ?? color,
    "--wiki-header-text": palette ? "#443747" : "#FFFFFF",
  } as CSSProperties;

  return (
    <main style={theme} className="min-h-screen bg-[#FCF9FB] text-[#443747]">
      <IrisNavbar />
      <article className="mx-auto my-6 max-w-[1160px] border border-[#E5CCDD] bg-white p-5 sm:p-9">
        <div className="mb-6 border-b border-black/15 pb-5">
          <div className="text-xs text-[#94738D]">
            <Link href="/wiki">Iris Wiki</Link> / {title}
          </div>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl">{title}</h1>
        </div>
        {children}
        <footer className="mt-10 border-t border-black/10 pt-5 text-xs text-gray-500">
          IRIS 비공식 팬 위키 · 제공된 안내문 기반
        </footer>
      </article>
    </main>
  );
}
