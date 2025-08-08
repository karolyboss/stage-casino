import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const register = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", { email, password });
      setSuccess("Sikeres regisztráció!");
      setError("");
    } catch (err) {
      setError("Hiba a regisztráció során.");
      setSuccess("");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-semibold mb-4">Regisztráció</h2>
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
        {success && <p className="text-green-400 mb-2">{success}</p>}
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <button
          className="w-full bg-green-600 hover:bg-green-700 p-2 rounded"
          onClick={register}
        >
          Regisztráció
        </button>
      </div>
    </div>
  );
}
