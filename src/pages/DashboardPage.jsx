import { useAuth } from "../hooks/useAuth.jsx";

export default function DashboardPage() {
  const { loading, user, logout } = useAuth();

  if (loading) {
    return <div>세션 확인 중...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <main>
      <h1>대시보드</h1>
      <p>{user.name}님 환영합니다.</p>
      <button type="button" onClick={logout}>
        로그아웃
      </button>
    </main>
  );
}



