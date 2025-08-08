import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Dice() {
  const [betAmount, setBetAmount] = useState(10);
  const [rollUnder, setRollUnder] = useState(50);
  const [result, setResult] = useState(null);

  const playDice = async () => {
    const userId = localStorage.getItem("userId");
    const res = await axios.post("http://localhost:5000/api/dice/play", {
      userId, betAmount, rollUnder
    });
    setResult(res.data);
  };

  return (
    <>
      <Navbar />
      <div className="p-4 max-w-md mx-auto text-white">
        <h1 className="text-2xl font-bold mb-4">🎲 Dice</h1>
        <input
          type="number"
          placeholder="Tét"
          value={betAmount}
          onChange={(e) => setBetAmount(e.target.value)}
          className="w-full p-2 mb-2 text-black"
        />
        <input
          type="number"
          placeholder="Roll Under (1-96)"
          value={rollUnder}
          onChange={(e) => setRollUnder(e.target.value)}
          className="w-full p-2 mb-4 text-black"
        />
        <button onClick={playDice} className="w-full bg-yellow-500 p-2 rounded">Dobás</button>
        {result && (
          <div className="mt-4 bg-gray-800 p-4 rounded">
            <p>Dobás: {result.result}</p>
            <p>Eredmény: {result.win ? "Nyertél!" : "Vesztettél"}</p>
            <p>Nyeremény: {result.payout}</p>
            <p>Új egyenleg: {result.newBalance}</p>
          </div>
        )}
      </div>
    </>
  );
}
