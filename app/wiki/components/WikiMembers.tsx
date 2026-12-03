"use client";

import { useSiteSettings } from "../../components/useSiteSettings";
import Image from "next/image";
import Link from "next/link";
import { members } from "../wiki-data";

const memberBackgrounds: Record<string, string> = {
  ira: "#F8ECEF",
  sangchu: "#F8F2D2",
  seon: "#E9F6E1",
  sebek: "#EEEEF0",
  rubit: "#E7F3FC",
};

export default function WikiMembers() {
  const settings = useSiteSettings();

  return (
    <div className="grid grid-cols-2 gap-px border border-[#E5CCDD] bg-[#E5CCDD] sm:grid-cols-5">
      {members
        .map((base) => ({
          ...base,
          ...settings.members?.[base.id],
        }))
        .map((m) => (
          <Link
            key={m.id}
            href={`/wiki/members/${m.id}`}
            className="group bg-white text-center"
          >
            <div
              className="relative aspect-square"
              style={{
                background: memberBackgrounds[m.id] || m.light,
              }}
            >
              <Image
                src={m.image}
                alt={m.name}
                fill
                sizes="200px"
                className="object-contain"
              />
            </div>

            <div
              className="p-2 font-bold group-hover:underline"
              style={{
                color: m.color,
                background: memberBackgrounds[m.id] || m.light,
              }}
            >
              {m.name}
            </div>

            <p className="p-2 text-xs leading-5">
              {m.description}
            </p>
          </Link>
        ))}
    </div>
  );
}