import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Keno() {
  const [numbers, setNumbers] = useState([]);
  const [betAmount, setBetAmount] = useState(10);
  const [result, setResult] = useState(null);

  const toggleNumber = (n) => {
    setNumbers(prev => prev.includes(n) ? prev.filter(x => x !== n) : [...prev, n]);
  };

  const playKeno = async () => {
    const userId = localStorage.getItem("userId");
    const res = await axios.post("http://localhost:5000/api/keno/play", {
      userId, selectedNumbers: numbers, betAmount
    });
    setResult(res.data);
  };

  return (
    <>
      <Navbar />
      <div className="p-4 max-w-xl mx-auto text-white">
        <h1 className="text-2xl font-bold mb-4">🎯 Keno</h1>
        <div className="grid grid-cols-8 gap-2 mb-4">
          {[...Array(40)].map((_, i) => (
            <button
              key={i}
              onClick={() => toggleNumber(i + 1)}
              className={`p-2 rounded ${numbers.includes(i + 1) ? "bg-yellow-400" : "bg-gray-700"}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <input
          type="number"
          placeholder="Tét"
          value={betAmount}
          onChange={(e) => setBetAmount(e.target.value)}
          className="w-full p-2 mb-4 text-black"
        />
        <button onClick={playKeno} className="w-full bg-yellow-500 p-2 rounded">Sorsolás</button>
        {result && (
          <div className="mt-4 bg-gray-800 p-4 rounded">
            <p>Sorsolt számok: {result.drawnNumbers.join(", ")}</p>
            <p>Találatok: {result.matches}</p>
            <p>Nyeremény: {result.payout}</p>
            <p>Új egyenleg: {result.newBalance}</p>
          </div>
        )}
      </div>
    </>
  );
}
