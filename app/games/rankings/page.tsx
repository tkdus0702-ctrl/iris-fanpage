import type { Metadata } from 'next';
import Link from 'next/link';
import IrisNavbar from '../../components/IrisNavbar';
import Rankings from './Rankings';
export const metadata: Metadata = {title:'게임 통합 리더보드', description:'이리스 미니게임의 게임별 최고 기록과 슬라이딩 퍼즐 난이도별 순위'};
export default function Page(){return <main className="min-h-screen bg-[#F9F1F6] text-[#443747]"><IrisNavbar/><section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8"><Link href="/games" className="text-sm font-bold text-[#76516C] hover:underline">← Games</Link><p className="mt-6 text-xs font-bold tracking-[.25em] text-[#76516C]">IRIS GAME CENTER</p><h1 className="mt-2 text-3xl font-black sm:text-4xl">Leaderboard.</h1><p className="mt-3 text-[#76516C]">게임별 순위와 최고 기록을 확인하세요.</p><Rankings/></section></main>}
