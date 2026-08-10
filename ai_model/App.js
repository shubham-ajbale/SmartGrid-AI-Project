import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setInterval(() => {
      axios.get("http://localhost:5000/data")
        .then(res => setData(res.data));
    }, 3000);
  }, []);

  const sendCommand = (cmd) => {
    axios.post("http://localhost:5000/control", { command: cmd });
  };

  return (
    <div>
      <h1>Smart Energy Dashboard</h1>

      <button onClick={() => sendCommand("ON")}>Turn ON</button>
      <button onClick={() => sendCommand("OFF")}>Turn OFF</button>

      {data.map((d, i) => (
        <div key={i}>
          Power: {d.power} W
        </div>
      ))}
    </div>
  );
}

export default App;