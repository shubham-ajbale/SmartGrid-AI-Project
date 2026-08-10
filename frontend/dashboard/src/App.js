import React, { useEffect, useState } from "react";
import axios from "axios";
import ChartComponent from "./ChartComponent";

function App() {
  const [data, setData] = useState([]);
  const [prediction, setPrediction] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {

      // Get data
      axios.get("http://localhost:5000/data")
        .then(res => setData(res.data))
        .catch(err => console.log(err));

      // Get prediction
      axios.get("http://localhost:5000/predict")
        .then(res => setPrediction(res.data.prediction))
        .catch(err => console.log(err));

    }, 2000);

    return () => clearInterval(interval);

  }, []);

  // 🔥 CONTROL FUNCTION (MISSING FIX)
  const sendCommand = (cmd) => {
    axios.post("http://localhost:5000/control", { command: cmd })
      .then(() => console.log("Command sent:", cmd))
      .catch(err => console.log(err));
  };

  return (
    <div style={{
      padding: "20px",
      fontFamily: "Arial",
      background: "#eef2f7"
    }}>
      
      <h1>⚡ Smart Grid Energy Dashboard</h1>

      {/* Prediction */}
      <div style={{
        background: "#fff",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "20px"
      }}>
        <h2>🔮 Predicted Load</h2>
        <h1>{prediction} W</h1>
      </div>

      {/* Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => sendCommand("ON")}>Turn ON</button>
        <button onClick={() => sendCommand("OFF")} style={{ marginLeft: "10px" }}>
          Turn OFF
        </button>
      </div>

      {/* Chart */}
      <div style={{
        background: "#fff",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "20px"
      }}>
        <h2>📊 Power Trend</h2>
        <ChartComponent data={data} />
      </div>

      {/* Table */}
      <div style={{
        background: "#fff",
        padding: "15px",
        borderRadius: "10px"
      }}>
        <h2>📋 Live Readings</h2>

        {data.map((d, i) => (
          <div key={i}>
            ⚡ Voltage: {d.voltage}V | 
            🔌 Current: {d.current}A | 
            🔥 Power: {d.power}W
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;