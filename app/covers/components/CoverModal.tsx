'use client';
import {useEffect,useRef} from 'react';
import type {Video} from '../cover-data';
export default function CoverModal({video,onClose}:{video:Video;onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const dialog=ref.current;dialog?.showModal();return ()=>{dialog?.close();};},[]);
 return <dialog ref={ref} onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}} className="fixed inset-0 m-auto w-[94vw] max-w-4xl overflow-hidden rounded-2xl bg-white p-0 text-[#443747] shadow-2xl backdrop:bg-black/65"><div className="flex items-center justify-between gap-4 p-4"><h2 className="font-semibold">{video.song}</h2><button type="button" onClick={onClose} aria-label="닫기" className="rounded-full bg-[#F1E4EF] px-3 py-1 text-xl">×</button></div><iframe className="aspect-video w-full bg-black" src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/><div className="p-4"><a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#76516C]">YouTube에서 보기 ↗</a></div></dialog>
}
