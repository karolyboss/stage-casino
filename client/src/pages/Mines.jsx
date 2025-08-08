import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Mines() {
  const [betAmount, setBetAmount] = useState(10);
  const [mineCount, setMineCount] = useState(5);
  const [result, setResult] = useState(null);

  const playMines = async () => {
    const userId = localStorage.getItem("userId");
    const res = await axios.post("http://localhost:5000/api/mines/play", {
      userId, betAmount, gridSize: 25, mineCount
    });
    setResult(res.data);
  };

  return (
    <>
      <Navbar />
      <div className="p-4 max-w-md mx-auto text-white">
        <h1 className="text-2xl font-bold mb-4">💣 Mines</h1>
        <input
          type="number"
          placeholder="Tét"
          value={betAmount}
          onChange={(e) => setBetAmount(e.target.value)}
          className="w-full p-2 mb-2 text-black"
        />
        <input
          type="number"
          placeholder="Aknák száma"
          value={mineCount}
          onChange={(e) => setMineCount(e.target.value)}
          className="w-full p-2 mb-4 text-black"
        />
        <button onClick={playMines} className="w-full bg-yellow-500 p-2 rounded">Játék</button>
        {result && (
          <div className="mt-4 bg-gray-800 p-4 rounded">
            <p>Aknamező: {result.gridSize} mező</p>
            <p>Aknák: {result.mineCount}</p>
            <p>Nyeremény: {result.payout}</p>
            <p>Új egyenleg: {result.newBalance}</p>
          </div>
        )}
      </div>
    </>
  );
}
