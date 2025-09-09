// src/pages/App.jsx
const API = import.meta.env.VITE_API_BASE_URL;
const SUCCESS_REDIRECT = "http://localhost:5173/oauth2/success";

export default function App() {
  const handleGoogleLogin = () => {
    window.location.href =
      `${API}/oauth2/authorization/google?redirect_uri=` +
      encodeURIComponent(SUCCESS_REDIRECT);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Google OAuth2 연결 테스트</h1>
      <button onClick={handleGoogleLogin}>구글로 로그인</button>
      <p style={{ marginTop: 12 }}>
        로그인 완료 후 서버가 <code>{SUCCESS_REDIRECT}</code>로
        리다이렉트합니다.
      </p>
      <p>
        로그인 후 <a href="/member">/member</a> 페이지에서 사용자 정보 호출을
        확인해보세요.
      </p>
    </div>
  );
}
