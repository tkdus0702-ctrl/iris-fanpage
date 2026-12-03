"use client";
import { useEffect, useState } from "react";
import { covers, type Cover } from "../wiki-data";
import type { Video } from "../../covers/cover-data";

export function useWikiCovers() {
  const [songs, setSongs] = useState<Cover[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/youtube/covers", { cache: "no-store", signal: controller.signal });
        const data = await response.json();
        if (!response.ok || !Array.isArray(data.videos)) throw new Error("커버곡 조회 실패");
        const videos = (data.videos as Video[]).filter(v => !v.hidden && /^[\w-]{11}$/.test(v.id));
        const result = videos.map((v): Cover => {
          const known = covers.find(c => c.title === v.song);
          const artists = Array.isArray(v.artists) ? [...new Set(v.artists.filter(Boolean))] : [];
          const type = v.type === "개인" ? "개인" : artists.includes("단체") || artists.length >= 5 ? "단체" : artists.length >= 2 ? "유닛" : known?.type === "유닛" && !v.overridden ? "유닛" : "단체";
          return { title: v.song || v.title, artists: artists.length ? artists : ["단체"], type, url: `https://www.youtube.com/watch?v=${v.id}` };
        });
        if (!controller.signal.aborted) { setSongs(result); setStatus("ready"); }
      } catch { if (!controller.signal.aborted) setStatus("error"); }
    }
    void load();
    return () => controller.abort();
  }, []);
  return { songs, status };
}
