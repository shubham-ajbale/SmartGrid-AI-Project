const express = require("express");
const mqtt = require("mqtt");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   1. MONGODB CONNECTION
========================= */

mongoose.connect("mongodb://127.0.0.1:27017/smartgrid")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ MongoDB Error:", err));

/* =========================
   2. MODEL
========================= */

const Energy = mongoose.model("Energy", {
  voltage: Number,
  current: Number,
  power: Number,
  time: { type: Date, default: Date.now }
});

/* =========================
   3. MQTT CONNECTION
========================= */


const client = mqtt.connect("mqtt://10.197.130.114");


client.on("connect", () => {
  console.log("✅ MQTT Connected");
  client.subscribe("smartgrid/energy");
});

client.on("message", async (topic, message) => {
  try {
    const data = JSON.parse(message.toString());

    console.log("📥 Data Received:", data);

    await Energy.create({
      voltage: data.voltage,
      current: data.current,
      power: data.power
    });

  } catch (err) {
    console.log("❌ Data Error:", err);
  }
});

/* =========================
   4. API ROUTES
========================= */

// Get latest data
app.get("/data", async (req, res) => {
  const data = await Energy.find().sort({ time: -1 }).limit(20);
  res.json(data);
});

// Control
app.post("/control", (req, res) => {
  const { command } = req.body;
  client.publish("smartgrid/control", command);
  console.log("📤 Command:", command);
  res.send("OK");
});

// AI Prediction (improved logic)
app.get("/predict", async (req, res) => {
  const data = await Energy.find().sort({ time: -1 }).limit(10);

  if (data.length === 0) {
    return res.json({ prediction: 0 });
  }

  // Weighted average (recent data more important)
  let totalWeight = 0;
  let weightedSum = 0;

  data.forEach((d, i) => {
    const weight = i + 1;
    weightedSum += d.power * weight;
    totalWeight += weight;
  });

  const prediction = Math.round(weightedSum / totalWeight);

  res.json({ prediction });
});

/* =========================
   5. START SERVER
========================= */
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});