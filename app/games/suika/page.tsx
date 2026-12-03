import type { Metadata } from "next";
import Link from "next/link";
import IrisNavbar from "../../components/IrisNavbar";
import SuikaFrame from "./SuikaFrame";
export const metadata: Metadata = {title:"IRIS 수박게임",description:"이리스 멤버를 합쳐 IRIS 로고를 완성하는 11단계 게임"};
export default function Page(){return <main className="min-h-screen bg-[#F9F1F6] text-[#443747]"><IrisNavbar/><section className="mx-auto max-w-[1100px] px-3 py-4 sm:px-6"><Link href="/games" className="text-sm font-bold text-[#76516C]">← Games</Link><SuikaFrame/></section></main>}
