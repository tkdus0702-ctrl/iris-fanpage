"use client";
import { useEffect, useState } from "react";
import VisitorDashboard from "./VisitorDashboard";
export default function Page() {
  const [state, setState] = useState<"loading" | "allowed" | "denied" | "error">("loading");
  useEffect(() => {
    let active = true;
    fetch("/api/admin/check", { cache: "no-store", credentials: "same-origin" })
      .then(async r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(d => { if (active) setState(d.admin === true ? "allowed" : "denied"); })
      .catch(() => { if (active) setState("error"); });
    return () => { active = false; };
  }, []);
  if (state === "allowed") return <VisitorDashboard />;
  return <main style={{padding: 32, maxWidth: 720, margin: "0 auto"}}>
    <p>{state === "loading" ? "인증 확인 중…" : state === "denied" ? "관리자 로그인이 필요합니다." : "인증 확인에 실패했습니다."}</p>
    {state !== "loading" && <a href="/">홈으로 이동</a>}
  </main>;
}
