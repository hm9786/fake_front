import { useState } from "react";
import { apiClient } from "../../lib/apiClient";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [form, setForm] = useState({
    password: "",
    name: "",
    phone: "",
    isTermsAgreed: false,
  });
  const [status, setStatus] = useState({
    message: null,
    step: "idle",
  });
  const [isLoading, setIsLoading] = useState(false);

  const setMessage = (message) => {
    setStatus((prev) => ({ ...prev, message }));
  };

  const setStep = (step) => {
    setStatus((prev) => ({ ...prev, step }));
  };

  const handleCheckEmail = async () => {
    setMessage(null);
    try {
      const { data } = await apiClient.post("/auth/check-email", {
        email: email.trim(),
      });
      const result = data;
      if (!result?.available) {
        setMessage(result?.message || "이미 사용 중인 이메일입니다.");
        return false;
      }
      return true;
    } catch (err) {
      const message = err?.response?.data?.message || "이메일 확인에 실패했습니다.";
      setMessage(message);
      return false;
    }
  };

  const handleSendCode = async () => {
    if (!(await handleCheckEmail())) return;

    setIsLoading(true);
    try {
      await apiClient.post("/auth/send-verification", { email: email.trim() });
      setStep("codeSent");
      setMessage("인증번호가 전송되었습니다.");
    } catch (err) {
      const message =
        err?.response?.data?.message || "인증번호 발송에 실패했습니다.";
      setMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async () => {
    if (!code.trim()) {
      setMessage("인증번호를 입력해 주세요.");
      return;
    }

    setIsLoading(true);
    try {
      await apiClient.post("/auth/verify-email", {
        email: email.trim(),
        code: code.trim(),
      });
      setStep("verified");
      setMessage("이메일 인증이 완료되었습니다.");
    } catch (err) {
      const message =
        err?.response?.data?.message || "인증번호 확인에 실패했습니다.";
      setMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!form.isTermsAgreed) {
      setMessage("약관 동의가 필요합니다.");
      return;
    }

    setIsLoading(true);
    try {
      await apiClient.post("/auth/register", {
        email: email.trim(),
        password: form.password,
        name: form.name,
        phone: form.phone,
        isTermsAgreed: form.isTermsAgreed,
      });
      setMessage("회원가입이 완료되었습니다. 로그인해 주세요.");
      setStep("completed");
    } catch (err) {
      const message =
        err?.response?.data?.message || "회원가입에 실패했습니다.";
      setMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field) => (event) => {
    setForm((prev) => ({
      ...prev,
      [field]:
        field === "isTermsAgreed" ? event.target.checked : event.target.value,
    }));
  };

  return (
    <div>
      <h1>회원가입</h1>

      <div>
        <label htmlFor="signup-email">이메일</label>
        <input
          id="signup-email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button type="button" onClick={handleSendCode} disabled={isLoading}>
          인증번호 받기
        </button>
      </div>

      {status.step !== "idle" && (
        <div>
          <label htmlFor="signup-code">인증번호</label>
          <input
            id="signup-code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
          />
          <button type="button" onClick={handleVerifyCode} disabled={isLoading}>
            인증번호 확인
          </button>
        </div>
      )}

      {status.step === "verified" && (
        <>
          <div>
            <label htmlFor="signup-password">비밀번호</label>
            <input
              id="signup-password"
              type="password"
              value={form.password}
              onChange={handleChange("password")}
            />
          </div>

          <div>
            <label htmlFor="signup-name">이름</label>
            <input
              id="signup-name"
              value={form.name}
              onChange={handleChange("name")}
            />
          </div>

          <div>
            <label htmlFor="signup-phone">전화번호</label>
            <input
              id="signup-phone"
              value={form.phone}
              onChange={handleChange("phone")}
            />
          </div>

          <label>
            <input
              type="checkbox"
              checked={form.isTermsAgreed}
              onChange={handleChange("isTermsAgreed")}
            />
            약관에 동의합니다.
          </label>

          <button type="button" onClick={handleRegister} disabled={isLoading}>
            회원가입
          </button>
        </>
      )}

      {status.message && <p>{status.message}</p>}
    </div>
  );
}



