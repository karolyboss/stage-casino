import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="p-8 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Üdv a 🎰 Stage Casinoban!</h1>
        <p className="text-lg mb-2">Játssz Dice, Keno, vagy Mines játékokkal!</p>
      </div>
    </>
  );
}
