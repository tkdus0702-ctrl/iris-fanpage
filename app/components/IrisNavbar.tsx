"use client";
import { IrisBgmSlot } from "./IrisBgm";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import IrisAdminButton from "./IrisAdminButton";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Iris Wiki", href: "/wiki" },
  { name: "Covers", href: "/covers" },
  { name: "Shorts", href: "/shorts" },
  { name: "Notice", href: "/notice" },
  { name: "Statistics", href: "/statistics" },
  { name: "Games", href: "/games" },
];

export default function IrisNavbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-[#E5CCDD]/60 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="IRIS Home" className="group flex shrink-0 items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-110">
            <Image src="/Iris_logo.png" alt="IRIS Logo" fill priority sizes="48px" className="object-contain" />
          </div>
        </Link>
        <nav aria-label="주 메뉴" className="flex min-w-0 items-center gap-5 overflow-x-auto sm:gap-8">
          {navigation.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname?.startsWith(item.href + "/");
            return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`shrink-0 text-[12px] font-bold tracking-wide transition-colors sm:text-sm ${active ? "text-[#A77C9B]" : "text-[#887D87] hover:text-[#A77C9B]"}`}>{item.name}</Link>;
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-2"><IrisBgmSlot />
          <IrisAdminButton /></div>
      </div>
    
    </header>
  );
}
