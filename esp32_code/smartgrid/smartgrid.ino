#include <WiFi.h>
#include <PubSubClient.h>

/* ================= WIFI ================= */
const char* ssid = "No One";
const char* password = "8390509746";

/* ================= MQTT ================= */
const char* mqtt_server = "10.54.253.114";

WiFiClient espClient;
PubSubClient client(espClient);

/* ================= PINS ================= */
const int relayPin = 23;
const int currentPin = 34;
const int voltagePin = 35;

/* ================= WIFI ================= */
void connectWiFi() {
  Serial.print("Connecting WiFi...");
  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\n✅ WiFi Connected");
  Serial.print("ESP IP: ");
  Serial.println(WiFi.localIP());
}

/* ================= CALLBACK ================= */
void callback(char* topic, byte* message, unsigned int length) {
  String msg = "";

  for (int i = 0; i < length; i++) {
    msg += (char)message[i];
  }

  Serial.println("------------");
  Serial.print("Received: ");
  Serial.println(msg);
  Serial.println("------------");

  // 🔥 DIRECT RELAY CONTROL
  if (msg == "ON") {
    digitalWrite(relayPin, LOW);
    Serial.println("Relay ON");
  } 
  else if (msg == "OFF") {
    digitalWrite(relayPin, HIGH);
    Serial.println("Relay OFF");
  }
}

/* ================= MQTT RECONNECT ================= */
void reconnect() {
  while (!client.connected()) {
    Serial.print("Connecting MQTT...");

    if (client.connect("ESP32Client")) {
      Serial.println("✅ Connected");
      client.subscribe("smartgrid/control");
      Serial.println("📡 Subscribed to smartgrid/control");
    } else {
      Serial.print("❌ Failed, rc=");
      Serial.print(client.state());
      Serial.println(" retrying...");
      delay(2000);
    }
  }
}

/* ================= CURRENT ================= */
float readCurrent() {
  float sum = 0;

  for (int i = 0; i < 50; i++) {
    int raw = analogRead(currentPin);
    float voltage = (raw / 4095.0) * 3.3;

    float current = (voltage - 2.5) / 0.066;
    sum += current;

    delay(2);
  }

  return abs(sum / 50);
}

/* ================= VOLTAGE ================= */
float readVoltage() {
  float sum = 0;

  for (int i = 0; i < 50; i++) {
    int raw = analogRead(voltagePin);
    float v = (raw / 4095.0) * 3.3;
    sum += v;
    delay(2);
  }

  float avg = sum / 50;
  return avg * 100;
}

/* ================= SETUP ================= */
void setup() {
  Serial.begin(115200);

  pinMode(relayPin, OUTPUT);
  digitalWrite(relayPin, LOW); // OFF initially

  connectWiFi();

  client.setServer(mqtt_server, 1883);
  client.setCallback(callback);
}

/* ================= LOOP ================= */
void loop() {

  if (!client.connected()) reconnect();
  client.loop();

  // 🔥 READ SENSOR
  float voltage = readVoltage();
  float current = readCurrent();
  float power = voltage * current;

  Serial.print("Voltage: "); Serial.println(voltage);
  Serial.print("Current: "); Serial.println(current);
  Serial.print("Power: "); Serial.println(power);

  // 🔥 CREATE JSON
  String data = "{";
  data += "\"voltage\":" + String(voltage, 2) + ",";
  data += "\"current\":" + String(current, 2) + ",";
  data += "\"power\":" + String(power, 2);
  data += "}";

  // 🔥 DEBUG PUBLISH
  Serial.print("Publishing: ");
  Serial.println(data);

  boolean status = client.publish("smartgrid/energy", data.c_str());

  if (status) {
    Serial.println("✅ Publish success");
  } else {
    Serial.println("❌ Publish failed");
  }

  delay(2000);
}