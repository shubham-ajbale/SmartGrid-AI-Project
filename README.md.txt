Smart Grid Energy Management System 

Complete Deployment Guide (Start → End) 

 

1. Introduction 

This project implements a Smart Grid Energy Monitoring and Control System using: 

MQTT (Mosquitto) → communication 

Node.js → backend server 

MongoDB → database 

React.js → frontend dashboard 

 

2. System Architecture 

MQTT Publisher (ESP32 / CMD) 

→ Mosquitto Broker 

→ Node.js Backend 

→ MongoDB Database 

→ React Frontend 

→ Control via MQTT 

 

3. Software Installation 

3.1 Install Node.js 

Download and install 

👉 Node.js 

Verify: 

node -v 
npm -v 
 

 

3.2 Install MongoDB 

Install 

👉 MongoDB 

Start service: 

net start MongoDB 
 

(Optional GUI) 

👉 MongoDB Compass 

 

3.3 Install Mosquitto 

Install 

👉 Mosquitto 

Run broker: 

"C:\Program Files\mosquitto\mosquitto.exe" 
 

 

3.4 Install React (via npx) 

npx create-react-app dashboard 
 

 

4. Project Setup 

4.1 Create Project Structure 

SmartGrid-AI-Project/ 
│ 
├── backend/ 
├── frontend/ 
│   └── dashboard/ 
 

 

4.2 Backend Setup 

cd backend 
npm init -y 
npm install express mongoose mqtt cors 
 

Create file: 

backend/server.js 
 

(Add final backend code) 

 

4.3 Frontend Setup 

cd frontend 
npx create-react-app dashboard 
cd dashboard 
npm install axios chart.js react-chartjs-2 
 

Replace: 

App.js 

ChartComponent.js 

 

5. Running the System 

5.1 Start MongoDB 

net start MongoDB 
 

 

5.2 Start MQTT Broker 

"C:\Program Files\mosquitto\mosquitto.exe" 
 

 

5.3 Start Backend 

cd backend 
node server.js 
 

Expected: 

MongoDB Connected 

MQTT Connected 

Server running on port 5000 

 

5.4 Start Frontend 

cd frontend\dashboard 
npm start 
 

Runs on: 

http://localhost:3000 

 

6. Testing the System 

 

6.1 Test MQTT Communication 

Subscriber: 

"C:\Program Files\mosquitto\mosquitto_sub.exe" -h localhost -t test 
 

Publisher: 

"C:\Program Files\mosquitto\mosquitto_pub.exe" -h localhost -t test -m "hello" 
 

 

6.2 Send Energy Data 

"C:\Program Files\mosquitto\mosquitto_pub.exe" -h localhost -t smartgrid/energy -m "{\"voltage\":220,\"current\":2,\"power\":440}" 
 

 

6.3 Test Backend API 

curl http://localhost:5000/data 
 

 

6.4 Test AI Prediction 

curl http://localhost:5000/predict 
 

 

6.5 Test Frontend 

Open: 

http://localhost:3000 

Check: 

Live data updates 

Graph visualization 

Prediction 

 

6.6 Test Control System 

Subscribe: 

"C:\Program Files\mosquitto\mosquitto_sub.exe" -h localhost -t smartgrid/control 
 

Send: 

curl -X POST http://localhost:5000/control -H "Content-Type: application/json" -d "{\"command\":\"ON\"}" 
 

 

7. Data Flow Verification 

MQTT publishes data 

Backend receives data 

Data stored in MongoDB 

API sends data to frontend 

Frontend updates graph 

Control commands sent via MQTT 

 

8. Validation Results 

Module 

Status 

MQTT Broker 

Working 

Backend Server 

Working 

MongoDB Storage 

Working 

API Response 

Working 

Frontend UI 

Working 

AI Prediction 

Working 

Control System 

Working 

 

9. Common Issues & Fixes 

Issue 

Solution 

Port 5000 in use 

Kill process / restart server 

mosquitto not recognized 

Use full path 

npm start error 

Run inside correct folder 

API not responding 

Start backend 

No data in UI 

Check backend & MQTT 

 

10. Conclusion 

The system successfully demonstrates: 

Real-time energy monitoring 

Data storage and analytics 

AI-based prediction 

Remote control functionality 

 

11. Future Scope 

ESP32 integration 

Cloud deployment 

Mobile application 

Advanced AI models 

 

 