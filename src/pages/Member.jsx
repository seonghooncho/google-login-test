// src/pages/Member.jsx
import { useEffect, useState } from "react";
import { api } from "../api";

export default function Member() {
  const [member, setMember] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        // 쿠키 X, Bearer O
        const res = await api.get("/member"); // => GET https://www.syncly-io.com/api/member
        setMember(res.data);
      } catch (e) {
        setErr(e?.response?.data || e.message);
      }
    })();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h2>/api/member 결과</h2>
      {member && <pre>{JSON.stringify(member, null, 2)}</pre>}
      {err && (
        <>
          <p style={{ color: "tomato" }}>에러</p>
          <pre style={{ color: "tomato" }}>{JSON.stringify(err, null, 2)}</pre>
        </>
      )}
    </div>
  );
}
