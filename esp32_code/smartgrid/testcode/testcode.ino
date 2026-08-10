const int relayPin = 23;

void setup() {
  pinMode(relayPin, OUTPUT);
}

void loop() {
  digitalWrite(relayPin, HIGH); // ON
  delay(3000);

  digitalWrite(relayPin, LOW);  // OFF
  delay(3000);
}