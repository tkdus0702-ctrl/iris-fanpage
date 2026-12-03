import Image from "next/image";
import type { ReactNode } from "react";

export default function WikiInfobox({
  name,
  english,
  image,
  rows,
}: {
  name: string;
  english: string;
  image: string;
  rows: [string, ReactNode][];
}) {
  return (
    <aside className="w-full overflow-hidden border-2 border-[var(--wiki-accent)] bg-white">
      <div
        className="p-4 text-center"
        style={{
          backgroundColor: "var(--wiki-header, var(--wiki-accent))",
          color: "var(--wiki-header-text, #FFFFFF)",
        }}
      >
        <h2 className="text-2xl font-bold">{name}</h2>
        <p className="text-sm">{english}</p>
      </div>
      <div className="relative aspect-[4/3] bg-[var(--wiki-light)]">
        <Image src={image} alt={name} fill sizes="(max-width:768px) 90vw, 430px" className="object-contain" />
      </div>
      <table className="w-full border-collapse text-sm">
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} className="border-t border-black/10">
              <th className="w-[32%] bg-[var(--wiki-light)] p-3 text-center text-[var(--wiki-accent)]">{label}</th>
              <td className="whitespace-pre-line break-words p-3">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </aside>
  );
}
