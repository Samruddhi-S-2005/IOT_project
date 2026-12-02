# Mini IoT System Simulation — Smart Temperature & Humidity Monitoring

[![Platform](https://img.shields.io/badge/Platform-ESP32%20DevKit%20V1-blue.svg)](https://wokwi.com)
[![Sensor](https://img.shields.io/badge/Sensor-DHT22%20%2F%20AM2302-brightgreen.svg)](https://wokwi.com)
[![Simulator](https://img.shields.io/badge/Simulator-Wokwi-orange.svg)](https://wokwi.com)
[![Dashboard](https://img.shields.io/badge/Dashboard-HTML5%20%2F%20Vanilla%20JS-blueviolet.svg)](Mini_IoT_Temperature_Monitoring/dashboard/index.html)
[![Tests](https://img.shields.io/badge/Audit%20Tests-48%2F48%20Passed-success.svg)](Mini_IoT_Temperature_Monitoring/test_suite.js)

A complete **Mini IoT System Simulation** that models an environmental temperature and humidity monitoring station using an **ESP32 DevKit V1** and a **DHT22 (AM2302)** digital sensor in the **Wokwi** simulator, paired with a responsive **Web Telemetry Dashboard** and full academic documentation.

> **Simulation Notice:** This is a simulation-based project; no physical hardware is required. The web dashboard runs locally in simulated demo mode and is decoupled from the Wokwi serial stream unless a serial bridge is configured.

---

## Key Features

- **Virtual Hardware Circuit (Wokwi):** ESP32 DevKit V1 wired to a DHT22 sensor on `GPIO 15` (`3.3V`, `GND`, `SDA`).
- **Non-Blocking Firmware (`sketch.ino`):** Uses `millis()` for 2.0-second periodic sampling without blocking the ESP32 main loop.
- **Sensor Fault Protection:** Uses `isnan()` validation so disconnected or failed sensor reads never produce false `0.0 °C` values.
- **Edge Threshold Alerting (`> 30.0 °C`):**
  - `Temperature <= 30.0 °C` → `[NORMAL STATUS]`, onboard LED (`GPIO 2`) OFF, `"alert": false`
  - `Temperature > 30.0 °C` → `[HIGH TEMPERATURE ALERT!]`, onboard LED (`GPIO 2`) ON, `"alert": true`
- **Dual Serial Telemetry (115200 baud):** Outputs both human-readable status cards and structured JSON payloads.
- **Interactive Web Dashboard:**
  - Live Temperature (`°C`) and Relative Humidity (`% RH`) metric cards.
  - Configurable safety threshold (`15 °C` – `60 °C`) with validation.
  - Pure HTML5 Canvas rolling history chart with dashed threshold reference line.
  - One-click scenario presets (*Normal 24°C*, *Alert >30°C*, *Extreme 38°C*), pause/resume stream, and history clear controls.

---

## System Architecture

![System Architecture](Mini_IoT_Temperature_Monitoring/diagrams/architecture.svg)

---

## Repository Structure

```text
IOT_project/
├── README.md                                  # Repository overview & quick start
├── .gitignore
└── Mini_IoT_Temperature_Monitoring/
    ├── README.md                              # Detailed project & simulation guide
    ├── PLAN.md                                # Project design & implementation plan
    ├── test_suite.js                          # Automated audit suite (48 checks)
    ├── wokwi/                                 # Wokwi circuit & ESP32 firmware
    │   ├── diagram.json                       # Circuit netlist (ESP32 + DHT22)
    │   ├── sketch.ino                         # Arduino C++ firmware
    │   ├── libraries.txt                      # DHT & Adafruit Unified Sensor libs
    │   └── wokwi.toml                         # Wokwi configuration
    ├── dashboard/                             # Offline Web Telemetry Dashboard
    │   ├── index.html
    │   ├── style.css
    │   └── app.js
    ├── diagrams/                              # System & firmware diagrams
    │   ├── architecture.mmd / .svg
    │   └── flowchart.mmd / .svg
    ├── docs/                                  # Academic report & viva materials
    │   ├── PROJECT_REPORT.md                  # Full academic project report
    │   ├── VIVA_QUESTIONS.md                  # 20 technical viva Q&As
    │   ├── DEMO_SCRIPT.md                     # 2–3 minute presentation script
    │   ├── TEST_CASES.md                      # Verification & test matrix
    │   └── SHARE_GUIDE.md
    └── screenshots/                           # Simulation & dashboard captures
```

---

## Screenshots

| Wokwi Circuit | Web Dashboard (Normal) | Web Dashboard (Alert) |
| :---: | :---: | :---: |
| ![Wokwi Circuit](Mini_IoT_Temperature_Monitoring/screenshots/01_wokwi_circuit.png) | ![Dashboard Normal](Mini_IoT_Temperature_Monitoring/screenshots/05_dashboard_normal.png) | ![Dashboard Alert](Mini_IoT_Temperature_Monitoring/screenshots/06_dashboard_alert.png) |

---

## Quick Start

### 1. Run the Wokwi Simulation
1. Open [Wokwi](https://wokwi.com) and select **ESP32** (*Start from scratch*).
2. Replace `diagram.json` with the contents of [`Mini_IoT_Temperature_Monitoring/wokwi/diagram.json`](Mini_IoT_Temperature_Monitoring/wokwi/diagram.json).
3. Replace `sketch.ino` with the contents of [`Mini_IoT_Temperature_Monitoring/wokwi/sketch.ino`](Mini_IoT_Temperature_Monitoring/wokwi/sketch.ino).
4. Add the libraries listed in [`Mini_IoT_Temperature_Monitoring/wokwi/libraries.txt`](Mini_IoT_Temperature_Monitoring/wokwi/libraries.txt) (`DHT sensor library`, `Adafruit Unified Sensor`).
5. Click **Start Simulation**, open the Serial Monitor (115200 baud), and drag the DHT22 temperature slider above `30.0 °C` to trigger alerts.

### 2. Launch the Web Telemetry Dashboard
Serve the dashboard locally using Python:
```bash
cd Mini_IoT_Temperature_Monitoring/dashboard
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser (or open `Mini_IoT_Temperature_Monitoring/dashboard/index.html` directly).

### 3. Run the Automated Audit Suite
Verify all 48 structural, circuit, firmware, dashboard, and documentation checks using Node.js:
```bash
node Mini_IoT_Temperature_Monitoring/test_suite.js
```

---

## Documentation & Resources

- **Detailed Execution Guide:** [`Mini_IoT_Temperature_Monitoring/README.md`](Mini_IoT_Temperature_Monitoring/README.md)
- **Academic Project Report:** [`Mini_IoT_Temperature_Monitoring/docs/PROJECT_REPORT.md`](Mini_IoT_Temperature_Monitoring/docs/PROJECT_REPORT.md)
- **Viva Voce Q&A (20 Questions):** [`Mini_IoT_Temperature_Monitoring/docs/VIVA_QUESTIONS.md`](Mini_IoT_Temperature_Monitoring/docs/VIVA_QUESTIONS.md)
- **Live Demo Script:** [`Mini_IoT_Temperature_Monitoring/docs/DEMO_SCRIPT.md`](Mini_IoT_Temperature_Monitoring/docs/DEMO_SCRIPT.md)
- **Test Cases & Verification:** [`Mini_IoT_Temperature_Monitoring/docs/TEST_CASES.md`](Mini_IoT_Temperature_Monitoring/docs/TEST_CASES.md)
- **Screenshots Gallery:** [`Mini_IoT_Temperature_Monitoring/screenshots/README.md`](Mini_IoT_Temperature_Monitoring/screenshots/README.md)
