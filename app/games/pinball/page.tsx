import type { Metadata } from "next";
import Link from "next/link";
import PinballFrame from "./PinballFrame";
import IrisNavbar from "../../components/IrisNavbar";
export const metadata: Metadata = { title: "IRIS Pinball", description: "이리스 멤버 구슬로 즐기는 핀볼 레이스" };
export default function PinballPage(){return <main className="min-h-screen bg-[#F9F1F6] text-[#443747]"><IrisNavbar/><div className="mx-auto max-w-[1250px] px-3 py-4 sm:px-6"><Link href="/games" className="text-sm font-bold text-[#76516C]">← Games</Link><PinballFrame/></div></main>}
