# Mini IoT System Simulation: Smart Temperature & Humidity Monitoring

[![IoT Simulation](https://img.shields.io/badge/Platform-ESP32%20DevKit%20V1-blue.svg)](https://wokwi.com)
[![Sensor](https://img.shields.io/badge/Sensor-DHT22%20%2F%20AM2302-brightgreen.svg)](https://wokwi.com)
[![Simulation Engine](https://img.shields.io/badge/Simulator-Wokwi-orange.svg)](https://wokwi.com)
[![Web Dashboard](https://img.shields.io/badge/Dashboard-HTML5%20%2F%20Vanilla%20JS-blueviolet.svg)](dashboard/index.html)
[![Verification Status](https://img.shields.io/badge/Status-100%25%20Verified%20Local-success.svg)](docs/TEST_CASES.md)

---

## 1. Project Overview

This project is a complete, student-ready IoT mini-project designed for a college **Activity-Based Continuous Assessment** on:
> **Topic 12: Mini IoT System Simulation — Simulate a temperature-monitoring system using an IoT simulation platform.**

It simulates an environmental monitoring station using an **ESP32 DevKit V1** microcontroller connected to a digital **DHT22 (AM2302)** temperature and humidity sensor inside the **Wokwi** online simulation platform. The embedded C++ firmware implements non-blocking periodic sampling, sensor error handling, and threshold-based alert evaluation (>30.0 °C).

A companion responsive **Web Telemetry Dashboard** provides an offline visual interface for live metrics, rolling Canvas charts, safety threshold adjustments, and scenario testing.

> **Engineering Transparency Notice:** This is a **simulation-based project**. No physical hardware was used or tested. The web dashboard runs in simulated demo mode and is decoupled from the Wokwi simulation unless an active serial bridge is configured.

---

## 2. Key Features

- **Virtual Microcontroller Circuit:** ESP32 DevKit V1 wired to DHT22 on GPIO 15 (3.3V power, ground, and single-wire digital data).
- **Non-Blocking Sampling:** Uses `millis()` for periodic 2.0-second reads without freezing the CPU core.
- **Robust Error Handling:** Detects `isnan()` conditions to prevent disconnected sensors from generating false 0.0 °C readings.
- **Edge Threshold Alerting:**
  - `Temperature <= 30.0 °C`: Reports `[NORMAL STATUS]`, GPIO 2 LED OFF, JSON `alert: false`.
  - `Temperature > 30.0 °C`: Reports `[HIGH TEMPERATURE ALERT!]`, GPIO 2 LED ON, JSON `alert: true`.
- **Dual Serial Telemetry:** Emits structured human-readable console cards alongside valid JSON strings at 115200 baud.
- **Responsive Web Dashboard:**
  - Modern light theme with navy and slate accents.
  - Temperature (°C) and Relative Humidity (% RH) cards.
  - Interactive safety threshold input (15 °C to 60 °C) with input validation.
  - Pure HTML5 Canvas rolling history chart with dashed threshold indicator.
  - One-click environmental scenarios (*Normal 24°C*, *Alert >30°C*, *Extreme 38°C*).
  - Clear history and stream pause controls.

---

## 3. Directory Layout

```
Mini_IoT_Temperature_Monitoring/
├── README.md                      # Primary project overview & execution guide
├── wokwi/                         # Wokwi circuit simulation files
│   ├── diagram.json               # Virtual circuit schematic & pin interconnects
│   ├── sketch.ino                 # Arduino C++ firmware
│   ├── libraries.txt              # Required Arduino library dependencies
│   └── wokwi.toml                 # Wokwi project configuration
├── dashboard/                     # Companion web telemetry dashboard
│   ├── index.html                 # Semantic HTML5 dashboard interface
│   ├── style.css                  # Modern responsive styling (light theme)
│   └── app.js                     # Telemetry generator, canvas chart & alert logic
├── diagrams/                      # System diagrams (Mermaid & SVG)
│   ├── architecture.mmd           # Architecture flowchart (Mermaid source)
│   ├── architecture.svg           # High-resolution vector architecture diagram
│   ├── flowchart.mmd              # Firmware logic flowchart (Mermaid source)
│   └── flowchart.svg              # High-resolution vector flowchart
├── docs/                          # Academic documentation & viva resources
│   ├── PROJECT_REPORT.md          # Comprehensive academic project report (8-12 pages)
│   ├── VIVA_QUESTIONS.md          # 20 technical viva questions with detailed answers
│   ├── DEMO_SCRIPT.md             # 2-3 minute timed presentation & demo script
│   └── TEST_CASES.md              # Test matrix (Verified vs Manual simulation)
├── screenshots/                   # Screenshot gallery & capture guide
│   └── README.md                  # Instructions for capturing and embedding screenshots
└── test_suite.js                  # Automated audit test runner (48 automated checks)
```

---

## 4. Prerequisites

No physical hardware or paid licenses are required. Ensure you have:
1. A modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox).
2. An active internet connection to access the [Wokwi Simulator](https://wokwi.com) (the web dashboard runs offline).
3. Optional: Python 3.x installed on Windows to serve the dashboard locally via `http.server`.

---

## 5. How to Run the Wokwi Simulation (Step-by-Step)

### Step 1: Open Wokwi
Navigate to [https://wokwi.com](https://wokwi.com) and click **ESP32** under *Start from scratch*.

### Step 2: Load Circuit Schematic (`diagram.json`)
1. In the Wokwi editor, click on the **diagram.json** tab.
2. Select all text, delete it, and paste the contents of `wokwi/diagram.json`:
   ```json
   {
     "version": 1,
     "author": "College CSE Student",
     "editor": "wokwi",
     "parts": [
       { "type": "board-esp32-devkit-c-v4", "id": "esp", "top": 20, "left": 0, "attrs": {} },
       { "type": "wokwi-dht22", "id": "dht1", "top": -90, "left": 130, "attrs": { "temperature": "25.0", "humidity": "55.0" } }
     ],
     "connections": [
       [ "esp:TX", "$serialMonitor:RX", "", [] ],
       [ "esp:RX", "$serialMonitor:TX", "", [] ],
       [ "esp:3V3", "dht1:VCC", "red", [ "v-20", "h80" ] ],
       [ "esp:GND.1", "dht1:GND", "black", [ "v-35", "h65" ] ],
       [ "esp:15", "dht1:SDA", "green", [ "v-15", "h40" ] ]
     ],
     "dependencies": {}
   }
   ```

### Step 3: Load Firmware Code (`sketch.ino`)
1. Click the **sketch.ino** tab.
2. Replace the editor contents with the code from `wokwi/sketch.ino`.

### Step 4: Configure Libraries (`libraries.txt`)
Click the **Library Manager** icon (or open the `libraries.txt` tab) and verify these two libraries are added:
```
DHT sensor library
Adafruit Unified Sensor
```

### Step 5: Start Simulation & View Serial Monitor
1. Click the green **Play / Start Simulation** button.
2. The bottom pane will open the Serial Monitor at 115200 baud, displaying the initialization banner:
   ```
   ==================================================
      MINI IoT SMART TEMP & HUMIDITY MONITORING      
   ==================================================
   Microcontroller : ESP32 DevKit V1 (Simulated)
   Sensor Model    : DHT22 / AM2302
   Signal Pin      : GPIO 15
   Alert Threshold : > 30.0 deg C
   Sampling Rate   : Every 2 seconds (Non-blocking)
   System Status   : INITIALIZED & READY
   ==================================================
   ```

### Step 6: Test Temperature Alerts
1. Click on the **DHT22** sensor body in the simulation view to open the slider popover.
2. Drag the temperature slider above **30.0 °C** (e.g., 34.5 °C).
3. On the next 2-second cycle, observe:
   - Serial Monitor prints `Status : [HIGH TEMPERATURE ALERT!]`.
   - ESP32 onboard LED (GPIO 2) illuminates.
   - Telemetry JSON sets `"alert": true`.
4. Drag the slider back below 30.0 °C; observe that the system returns to `[NORMAL STATUS]` and the LED turns OFF.

---

## 6. How to Run the Web Dashboard on Windows

The dashboard runs locally without third-party frameworks or external connections.

### Method 1: Using Python Built-in Web Server (Recommended)
Open Windows PowerShell:
```powershell
# Navigate to the dashboard directory
cd d:\Samruddhi\Projects\IOT_Project\Mini_IoT_Temperature_Monitoring\dashboard

# Start local HTTP server on port 8000
python -m http.server 8000
```
Open your browser and navigate to:
```
http://localhost:8000
```

### Method 2: Direct File Execution (Zero Setup)
1. Open Windows File Explorer.
2. Navigate to: `d:\Samruddhi\Projects\IOT_Project\Mini_IoT_Temperature_Monitoring\dashboard\`
3. Double-click `index.html` to open it directly in your default browser.

---

## 7. What is Simulated vs. Actually Verified

| Project Aspect | Implementation Type | Verification Status |
| :--- | :--- | :--- |
| **Circuit Layout** | Wokwi JSON Netlist | **Verified locally** (Valid JSON, correct pin mapping) |
| **Firmware Code** | Arduino C++ Sketch | **Verified locally** (Static syntax, timing, error traps) |
| **Dashboard UI & Logic** | Vanilla HTML5/CSS/JS | **Verified locally** (`node -c`, offline browser render) |
| **Canvas History Chart** | Native HTML5 Canvas | **Verified locally** (Dynamic bounds, threshold line) |
| **Wokwi Live Simulation** | Online Browser Simulator | **Requires manual step** in [Wokwi](https://wokwi.com) |
| **Physical Hardware** | None (Simulation only) | Not applicable (explicitly out of scope) |

---

## 8. Viva Voce Quick-Reference Guide

- **Project Presentation Script:** See `docs/DEMO_SCRIPT.md` for a timed 2–3 minute walkthrough.
- **20 Key Viva Q&As:** See `docs/VIVA_QUESTIONS.md` for answers covering IoT principles, ESP32 architecture, DHT22 operation, `millis()` vs `delay()`, and `isnan()` error handling.
- **Academic Project Report:** See `docs/PROJECT_REPORT.md` for the complete 20-section report.
- **Screenshot Captures:** Follow `screenshots/README.md` to save images of your live simulation runs.
