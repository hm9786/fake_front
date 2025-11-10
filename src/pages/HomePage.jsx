import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";

export default function HomePage() {
  const { loading, user } = useAuth();

  return (
    <main>
      <h1>메인 페이지</h1>
      {loading ? (
        <p>세션 확인 중...</p>
      ) : user ? (
        <>
          <p>{user.name}님 안녕하세요.</p>
          <Link to="/dashboard">대시보드로 이동</Link>
        </>
      ) : (
        <>
          <p>서비스를 이용하려면 로그인해 주세요.</p>
          <div>
            <Link to="/login">로그인</Link>
            {" | "}
            <Link to="/signup">회원가입</Link>
          </div>
        </>
      )}
    </main>
  );
}



