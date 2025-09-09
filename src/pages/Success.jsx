// src/pages/Success.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { reissueAndStoreToken } from "../api";

export default function Success() {
  const nav = useNavigate();
  const [msg, setMsg] = useState("로그인 처리 중... (재발급 호출)");

  useEffect(() => {
    (async () => {
      try {
        // ★ refresh 쿠키로 accessToken 재발급
        await reissueAndStoreToken();
        setMsg("accessToken 발급 완료! /member로 이동합니다...");
        setTimeout(() => nav("/member"), 600);
      } catch (e) {
        console.error(e);
        setMsg("재발급 실패. 콘솔을 확인하세요.");
      }
    })();
  }, [nav]);

  return <div style={{ padding: 24 }}>{msg}</div>;
}
