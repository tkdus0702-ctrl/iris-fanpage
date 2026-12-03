import type { Metadata } from "next";
import Link from "next/link";
import IrisNavbar from "../../components/IrisNavbar";
import GameFrame from "./GameFrame";
export const metadata: Metadata = {title:"IRIS Memory",description:"이리스 카드의 짝을 기억하고 맞추세요"};
export default function Page(){return <main className="min-h-screen bg-[#F9F1F6] text-[#443747]"><IrisNavbar/><section className="mx-auto max-w-[1100px] px-3 py-4 sm:px-6"><Link href="/games" className="text-sm font-bold text-[#76516C]">← Games</Link><GameFrame/></section></main>}
