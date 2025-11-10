import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    try {
      const result = await login(email, password);
      if (result?.success) {
        navigate("/dashboard");
      } else {
        setError(result?.message || "로그인에 실패했습니다.");
      }
    } catch (err) {
      const message = err?.response?.data?.message || "로그인 실패";
      setError(message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>로그인</h1>

      <label>
        이메일
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label>
        비밀번호
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <button type="submit">로그인</button>

      {error && <p>{error}</p>}
    </form>
  );
}



