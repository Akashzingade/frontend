import { useEffect, useState } from "react";

function App() {
  const [msg, setMsg] = useState("Loading...");

  useEffect(() => {
    fetch("/api/hello")
      .then(res => res.json())
      .then(data => setMsg(data.message));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>React + Node.js on Vercel</h1>
      <p>{msg}</p>
    </div>
  );
}

export default App;