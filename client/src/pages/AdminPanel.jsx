import { useState } from "react";
import axios from "axios";
import "../stage_theme.css";

export default function AdminPanel() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [crashLogs, setCrashLogs] = useState([]);
  const [logUserId, setLogUserId] = useState(null);
  const [balanceChanges, setBalanceChanges] = useState({});

  const fetchUsers = async () => {
    const encoded = btoa(`${email}:${password}`);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/users", {
        headers: { "X-Admin-Secret": encoded }
      });
      setUsers(res.data);
      setAuthorized(true);
      setError("");
    } catch (err) {
      setError("Access denied. Check credentials.");
    }
  };

  const fetchCrashLogs = async (userId) => {
    const encoded = btoa(`${email}:${password}`);
    try {
      const res = await axios.get(`http://localhost:5000/api/admin/logs/crash/${userId}`, {
        headers: { "X-Admin-Secret": encoded }
      });
      setCrashLogs(res.data);
      setLogUserId(userId);
    } catch (err) {
      setError("Crash log lekérdezés sikertelen.");
    }
  };

  const handleBalanceChange = (userId, value) => {
    setBalanceChanges({ ...balanceChanges, [userId]: value });
  };

  const updateBalance = async (userId, amount) => {
    const encoded = btoa(`${email}:${password}`);
    try {
      await axios.post("http://localhost:5000/api/admin/update-balance", {
        userId,
        amount
      }, {
        headers: { "X-Admin-Secret": encoded }
      });
      fetchUsers();
    } catch (err) {
      alert("Hiba az egyenleg módosításánál.");
    }
  };

  const deleteUser = async (userId) => {
    const confirmed = window.confirm("Biztosan törölni szeretnéd a felhasználót?");
    if (!confirmed) return;
    const encoded = btoa(`${email}:${password}`);
    try {
      await axios.post("http://localhost:5000/api/admin/delete-user", { userId }, {
        headers: { "X-Admin-Secret": encoded }
      });
      fetchUsers();
    } catch (err) {
      alert("Hiba a törlés során.");
    }
  };

  const toggleBan = async (user) => {
    const encoded = btoa(`${email}:${password}`);
    try {
      await axios.post("http://localhost:5000/api/admin/ban-user", {
        userId: user._id,
        isBanned: !user.isBanned
      }, {
        headers: { "X-Admin-Secret": encoded }
      });
      fetchUsers();
    } catch (err) {
      alert("Hiba a tiltás/engedélyezés során.");
    }
  };

  return (
    <div className="container card">
      <h2>Admin Panel</h2>
      {!authorized ? (
        <div>
          <input type="text" placeholder="Admin email" value={email} onChange={e => setEmail(e.target.value)} />
          <input type={showPassword ? "text" : "password"} placeholder="Admin password" value={password} onChange={e => setPassword(e.target.value)} />
          <label>
            <input type="checkbox" checked={showPassword} onChange={() => setShowPassword(!showPassword)} /> Show password
          </label>
          <button onClick={fetchUsers}>Access Panel</button>
          {error && <p>{error}</p>}
        </div>
      ) : (
        <>
          <table>
            <thead>
              <tr><th>Email</th><th>Balance</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id}>
                  <td>{user.email}</td>
                  <td>{user.balance.toFixed(2)}</td>
                  <td>
                    <button onClick={() => toggleBan(user)}>{user.isBanned ? "Unban" : "Ban"}</button>
                    <button onClick={() => fetchCrashLogs(user._id)}>Crash log</button>
                    <input type="number" placeholder="Összeg" value={balanceChanges[user._id] || ""} onChange={e => handleBalanceChange(user._id, e.target.value)} />
                    <button onClick={() => updateBalance(user._id, balanceChanges[user._id])}>Hozzáad</button>
                    <button onClick={() => updateBalance(user._id, -balanceChanges[user._id])}>Levon</button>
                    <button onClick={() => deleteUser(user._id)} style={{ color: "red" }}>Törlés</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {logUserId && crashLogs.length > 0 && (
            <div>
              <h3>Crash játék előzmények</h3>
              <table>
                <thead><tr><th>Tét</th><th>Crash pont</th><th>Cashout</th><th>Nyeremény</th><th>Dátum</th></tr></thead>
                <tbody>
                  {crashLogs.map(log => (
                    <tr key={log._id}>
                      <td>{log.betAmount}</td>
                      <td>{log.crashPoint}</td>
                      <td>{log.cashoutMultiplier}</td>
                      <td>{log.payout.toFixed(2)}</td>
                      <td>{new Date(log.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}