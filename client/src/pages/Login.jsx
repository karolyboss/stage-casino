import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/login", { email, password });
      alert("Sikeres bejelentkezés");
    } catch (err) {
      setError("Hibás bejelentkezés");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-semibold mb-4">Bejelentkezés</h2>
        <input
          className="w-full p-2 mb-4 text-black rounded"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="w-full p-2 mb-4 text-black rounded"
          placeholder="Jelszó"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <button
          className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded"
          onClick={login}
        >
          Bejelentkezés
        </button>
      </div>
    </div>
  );
}
