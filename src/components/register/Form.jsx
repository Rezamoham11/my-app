import { useContext, useState } from "react";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";

export default function Form() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { registerUser } = useContext(AuthContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("رمز عبور و تایید رمز عبور یکسان نیستند.");
      return;
    }

    registerUser({ fullName, email, password });
  };

  return (
    <div className="p-8 sm:p-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">ساخت حساب کاربری</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <FaUser className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            type="text"
            placeholder="نام کامل"
            className="input-form pr-12"
          />
        </div>

        <div className="relative">
          <FaEnvelope className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="ایمیل"
            className="input-form pr-12"
          />
        </div>

        <div className="relative">
          <FaLock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="رمز عبور"
            className="input-form pr-12"
          />
        </div>

        <div className="relative">
          <FaLock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            type="password"
            placeholder="تایید رمز عبور"
            className="input-form pr-12"
          />
        </div>

        <button type="submit" className="btn-primary">
          ساخت حساب کاربری
        </button>

        <div className="text-center text-sm text-gray-600">
          حساب داری؟{" "}
          <a href="/login" className="text-blue-600 hover:underline">
            وارد شو
          </a>
        </div>
      </form>
    </div>
  );
}
