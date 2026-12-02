/*
 * Mini IoT System Simulation: Smart Temperature & Humidity Monitoring
 * Platform: ESP32 DevKit V1 (Simulated via Wokwi)
 * Sensor: DHT22 (AM2302) Digital Relative Humidity & Temperature Sensor
 * 
 * Pin Connections:
 *   - DHT22 VCC  -> ESP32 3V3 (3.3V Power Supply)
 *   - DHT22 GND  -> ESP32 GND (Ground)
 *   - DHT22 SDA  -> ESP32 GPIO 15 (Digital Input Pin with Internal Pull-up)
 *   - ESP32 GPIO 2 (Optional Onboard LED) -> Status Indicator
 * 
 * Objective:
 *   Demonstrate digital sensor data acquisition, processing, non-blocking sampling,
 *   graceful error validation, and threshold-based thermal alert notification.
 */

#include <Adafruit_Sensor.h>
#include <DHT.h>

// -----------------------------------------------------------------------------
// Pin Configuration & Constants
// -----------------------------------------------------------------------------
#define DHTPIN 15           // ESP32 GPIO pin connected to DHT22 data pin (SDA)
#define DHTTYPE DHT22       // Sensor model AM2302 / DHT22
#define STATUS_LED_PIN 2    // Optional ESP32 onboard LED (GPIO 2)

// High-temperature alert threshold in degrees Celsius
const float HIGH_TEMP_THRESHOLD = 30.0;

// Sampling interval: DHT22 requires at least 2000ms (2s) between physical readings
const unsigned long SAMPLING_INTERVAL_MS = 2000;

// -----------------------------------------------------------------------------
// Global Sensor Instance & Variables
// -----------------------------------------------------------------------------
DHT dht(DHTPIN, DHTTYPE);

unsigned long previousMillis = 0;   // Stores the timestamp of the last reading
unsigned long sampleCounter = 0;    // Tracks the total number of sampling cycles

// -----------------------------------------------------------------------------
// Setup Routine: Executed once on boot/reset
// -----------------------------------------------------------------------------
void setup() {
  // 1. Initialize hardware Serial Monitor at 115200 baud rate for low-latency logging
  Serial.begin(115200);
  delay(500); // Short settle time for hardware UART buffers

  // 2. Configure status LED output
  pinMode(STATUS_LED_PIN, OUTPUT);
  digitalWrite(STATUS_LED_PIN, LOW); // LED OFF initially

  // 3. Initialize DHT22 digital sensor
  dht.begin();

  // 4. Print clean system initialization banner to Serial Monitor
  Serial.println(F("=================================================="));
  Serial.println(F("   MINI IoT SMART TEMP & HUMIDITY MONITORING      "));
  Serial.println(F("=================================================="));
  Serial.println(F("Microcontroller : ESP32 DevKit V1 (Simulated)    "));
  Serial.println(F("Sensor Model    : DHT22 / AM2302                 "));
  Serial.println(F("Signal Pin      : GPIO 15                        "));
  Serial.print(F("Alert Threshold : > "));
  Serial.print(HIGH_TEMP_THRESHOLD, 1);
  Serial.println(F(" deg C"));
  Serial.print(F("Sampling Rate   : Every "));
  Serial.print(SAMPLING_INTERVAL_MS / 1000);
  Serial.println(F(" seconds (Non-blocking)"));
  Serial.println(F("System Status   : INITIALIZED & READY"));
  Serial.println(F("==================================================\n"));
}

// -----------------------------------------------------------------------------
// Main Loop: Continuously checks timer and acquires sensor data
// -----------------------------------------------------------------------------
void loop() {
  unsigned long currentMillis = millis();

  // Non-blocking timer check: executes reading every SAMPLING_INTERVAL_MS
  if (currentMillis - previousMillis >= SAMPLING_INTERVAL_MS) {
    previousMillis = currentMillis;
    sampleCounter++;

    // Read humidity (% RH) and temperature (Celsius) from DHT22
    float humidity = dht.readHumidity();
    float temperature = dht.readTemperature();

    // -------------------------------------------------------------------------
    // Error Handling: Verify sensor output
    // -------------------------------------------------------------------------
    // If the sensor is disconnected, busy, or experiencing CRC checksum failure,
    // the DHT library returns NaN (Not-a-Number).
    // RULE: We NEVER treat NaN as 0.0, and NEVER trigger alerts on invalid data.
    if (isnan(temperature) || isnan(humidity)) {
      digitalWrite(STATUS_LED_PIN, LOW);
      Serial.println(F("--------------------------------------------------"));
      Serial.print(F("[Sample #"));
      Serial.print(sampleCounter);
      Serial.println(F("] [SENSOR READ ERROR]"));
      Serial.println(F("  Status: FAILED to read from DHT22 sensor!"));
      Serial.println(F("  Action: Check wiring on GPIO 15, VCC 3.3V, and GND."));
      Serial.println(F("--------------------------------------------------\n"));
      return; // Skip threshold comparison for invalid samples
    }

    // -------------------------------------------------------------------------
    // Process Valid Readings & Evaluate High-Temperature Threshold
    // -------------------------------------------------------------------------
    bool isHighTempAlert = (temperature > HIGH_TEMP_THRESHOLD);

    Serial.println(F("--------------------------------------------------"));
    Serial.print(F("Sample #"));
    Serial.print(sampleCounter);
    Serial.print(F(" | Uptime: "));
    Serial.print(currentMillis / 1000);
    Serial.println(F("s"));

    Serial.print(F("  Temperature : "));
    Serial.print(temperature, 1);
    Serial.print(F(" °C  (Threshold: "));
    Serial.print(HIGH_TEMP_THRESHOLD, 1);
    Serial.println(F(" °C)"));

    Serial.print(F("  Humidity    : "));
    Serial.print(humidity, 1);
    Serial.println(F(" % RH"));

    // -------------------------------------------------------------------------
    // Status & Alert Output
    // -------------------------------------------------------------------------
    if (isHighTempAlert) {
      digitalWrite(STATUS_LED_PIN, HIGH); // Turn ON LED for visual warning
      Serial.println(F("  Status      : [HIGH TEMPERATURE ALERT!]"));
      Serial.print(F("  Warning     : Temperature exceeds "));
      Serial.print(HIGH_TEMP_THRESHOLD, 1);
      Serial.println(F(" °C threshold!"));
    } else {
      digitalWrite(STATUS_LED_PIN, LOW);  // Turn OFF LED
      Serial.println(F("  Status      : [NORMAL STATUS]"));
      Serial.println(F("  Condition   : Environmental readings within safe parameters."));
    }

    // Structured JSON telemetry log (convenient for parsing / serial logging)
    Serial.print(F("  Telemetry   : {\"sample\":"));
    Serial.print(sampleCounter);
    Serial.print(F(",\"temp_c\":"));
    Serial.print(temperature, 1);
    Serial.print(F(",\"humidity\":"));
    Serial.print(humidity, 1);
    Serial.print(F(",\"alert\":"));
    Serial.print(isHighTempAlert ? "true" : "false");
    Serial.println(F("}"));

    Serial.println(F("--------------------------------------------------\n"));
  }
}
