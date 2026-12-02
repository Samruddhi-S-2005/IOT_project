# MINI IoT SYSTEM SIMULATION: SMART TEMPERATURE AND HUMIDITY MONITORING

---

### **ACTIVITY-BASED CONTINUOUS ASSESSMENT REPORT**
**Course / Subject:** Internet of Things (IoT) / Embedded Systems  
**Topic 12:** Mini IoT System Simulation — Simulate a temperature-monitoring system using an IoT simulation platform  
**Academic Year:** 2026 – 2027  

```
========================================================================================
[ INSTITUTION NAME PLACEHOLDER ]
Department of Computer Science and Engineering
========================================================================================

PROJECT TITLE:
Mini IoT System Simulation — Smart Temperature and Humidity Monitoring

SUBMITTED BY:
1. Student Name: [ STUDENT_NAME_1 ]       USN: [ USN_PLACEHOLDER_1 ]
2. Student Name: [ STUDENT_NAME_2 ]       USN: [ USN_PLACEHOLDER_2 ]

UNDER THE GUIDANCE OF:
[ FACULTY_GUIDE_NAME_AND_DESIGNATION ]
Department of Computer Science and Engineering
[ INSTITUTION_NAME_PLACEHOLDER ]

SUBMISSION DATE: October 14, 2026
========================================================================================
```

---

## TABLE OF CONTENTS

1. [Abstract](#1-abstract)
2. [Introduction to IoT](#2-introduction-to-iot)
3. [Problem Statement](#3-problem-statement)
4. [Objectives](#4-objectives)
5. [Scope and Limitations](#5-scope-and-limitations)
6. [Hardware Components Represented in Simulation](#6-hardware-components-represented-in-simulation)
7. [Software Requirements & Toolchain](#7-software-requirements--toolchain)
8. [System Architecture](#8-system-architecture)
9. [Circuit Design and Pin Connections](#9-circuit-design-and-pin-connections)
10. [Methodology](#10-methodology)
11. [Algorithm and Flowchart](#11-algorithm-and-flowchart)
12. [Firmware Implementation Explanation](#12-firmware-implementation-explanation)
13. [Web Dashboard Explanation](#13-web-dashboard-explanation)
14. [Step-by-Step Simulation Procedure](#14-step-by-step-simulation-procedure)
15. [Results and Discussion](#15-results-and-discussion)
16. [Test Cases and Verification Matrix](#16-test-cases-and-verification-matrix)
17. [Real-World Applications](#17-real-world-applications)
18. [Limitations and Future Enhancements](#18-limitations-and-future-enhancements)
19. [Conclusion](#19-conclusion)
20. [References](#20-references)

---

## 1. ABSTRACT

In contemporary embedded engineering, smart environmental sensing forms the foundation of smart homes, pharmaceutical cold chains, industrial process control, and server rack monitoring. Physical prototyping during early academic or exploratory stages often faces logistical hurdles, including hardware procurement lead times, component damage risks, and diagnostic measurement limitations. 

This project presents a complete, rigorous, student-level simulation of an IoT-based Smart Temperature and Humidity Monitoring System. Utilizing the **Wokwi** online simulation engine, the architecture models an **ESP32 DevKit V1** 32-bit microcontroller interfaced with a high-accuracy digital **DHT22 (AM2302)** sensor over a single-wire digital bus (GPIO 15). The embedded firmware, developed in Arduino C++, enforces non-blocking periodic sampling (every 2.0 seconds), strict sensor validation via NaN (Not-a-Number) error trapping, and an edge-level threshold evaluation engine configured at 30.0 °C. When ambient temperatures exceed this threshold, the ESP32 activates visual actuation on GPIO 2 and issues formatted console alerts alongside structured telemetry payloads over a 115200 baud UART link. 

Complementing the firmware simulation, an offline, zero-dependency, responsive **Web Telemetry Dashboard** built with vanilla HTML5, CSS3, and JavaScript models the supervisory presentation tier. The dashboard incorporates real-time key performance indicators, dynamic threshold recalibration, visual alert banners, an HTML5 Canvas rolling history graph, and interactive scenario injections. The project highlights a decoupled architecture that separates embedded firmware execution from presentation telemetry, providing an accessible, robust, and verifiable framework for academic demonstration and viva voce evaluation.

---

## 2. INTRODUCTION TO IoT

The **Internet of Things (IoT)** refers to an interconnected paradigm of physical computing objects, sensors, actuators, and computing units embedded with electronics, software, and network communication capabilities that enable them to capture, process, and exchange telemetry data with minimal human intervention.

A standard IoT solution stack comprises four fundamental tiers:
1. **Perception / Physical Sensing Tier:** Captures analog physical phenomena (such as thermal energy, relative humidity, atmospheric pressure, or luminosity) and converts them into conditioned electrical signals.
2. **Edge Processing & Microcontroller Tier:** Executes embedded firmware to sample sensor inputs, perform analog-to-digital conversion (ADC) or single-wire protocol decoding, filter signal noise, and enforce safety boundaries locally.
3. **Transport & Network Tier:** Bridges edge nodes to supervisory systems via industrial buses (UART, I2C, SPI) or wireless communication protocols (Wi-Fi, Bluetooth LE, Zigbee, LoRaWAN, Cellular NB-IoT).
4. **Application & Presentation Tier:** Aggregates time-series streams into dashboards, triggers automated notifications, and provides historical trend analysis for human operators or automated cloud workloads.

In educational and rapid-prototyping environments, **virtual simulation platforms** have emerged as a cornerstone of modern engineering pedagogy. Simulators allow students and embedded software developers to validate firmware control logic, assess peripheral timing constraints, and stress-test threshold anomalies without the risk of electrical short-circuits or hardware resource constraints.

---

## 3. PROBLEM STATEMENT

Manual and periodic monitoring of ambient room conditions, greenhouse temperatures, or laboratory cold-storage units is inherently error-prone, labor-intensive, and incapable of rapid response during abrupt thermal anomalies. Sudden spikes in temperature can lead to server room hardware throttling, spoilage of temperature-sensitive medical vaccines, or agricultural crop damage.

Furthermore, university students tasked with designing IoT monitoring solutions frequently encounter hardware barriers:
- Inaccessibility or damage to physical ESP32 boards and delicate digital capacitive sensors.
- Complications arising from faulty jumper wires or floating breadboard connections.
- Difficulties in generating repeatable abnormal thermal spikes on physical bench sensors during short viva voce demonstrations.

Therefore, there is a clear academic and practical need for a **deterministic, simulated IoT temperature and humidity monitoring system** that accurately reflects industrial embedded logic, models real-world sensor behavior, logs telemetry cleanly, and provides a companion visual interface for demonstrative evaluation.

---

## 4. OBJECTIVES

The primary engineering objectives of this project are:
1. **Virtual Microcontroller Simulation:** Configure and run an ESP32 DevKit V1 simulation in the Wokwi online IoT platform.
2. **Digital Sensor Interfacing:** Interface a simulated DHT22 (AM2302) sensor to ESP32 GPIO 15 using proper power and ground configurations.
3. **Robust Embedded Firmware:** Develop an Arduino C++ sketch that:
   - Initializes hardware UART communication at 115200 baud.
   - Samples relative humidity (%) and temperature (°C) periodically at 2.0-second intervals using non-blocking timer logic (`millis()`).
   - Implements strict validation against corrupt or disconnected sensor states (`isnan()` verification), guaranteeing invalid readings are never treated as numerical zero.
   - Evaluates a configurable high-temperature alert threshold set at 30.0 °C.
   - Triggers explicit `HIGH TEMPERATURE ALERT` and `NORMAL STATUS` notifications on both the Serial Monitor and an onboard status LED.
4. **Independent Web Dashboard:** Build a modern, responsive web dashboard using vanilla HTML5, CSS3, and JavaScript that visualizes live metrics, displays an HTML5 Canvas temperature chart with a safety threshold line, provides dynamic alert banners, and enables interactive scenario injection for offline demonstration.
5. **Decoupled Architecture Verification:** Document and explain the explicit separation between the embedded Wokwi simulation and the presentation dashboard, avoiding misleading claims of cloud integration while adhering to rigorous software engineering principles.

---

## 5. SCOPE AND LIMITATIONS

### 5.1 Project Scope
- Simulates an environmental monitoring station inside a browser-based simulation runtime (Wokwi).
- Verifies edge logic: data acquisition, error detection, digital filtering, threshold checking, and actuation.
- Generates human-readable console banners and structured JSON telemetry records across the serial bus.
- Provides an interactive web dashboard capable of running offline on any modern browser without third-party frameworks or databases.

### 5.2 Identified Limitations
- **No Direct Physical Hardware:** The project is executed entirely within virtual simulation environments; physical PCB fabrication, power supply decoupling capacitors, and physical RF antennae are not tested.
- **Loosely Coupled Dashboard:** The web dashboard uses a deterministic client-side telemetry simulation model. It does not ingest live serial packets from Wokwi unless an external hardware serial-to-WebSocket bridge daemon is actively running on the host machine.
- **Local Simulation Scope:** Cloud platforms (e.g., AWS IoT Core, Adafruit IO, ThingSpeak), cloud message brokers (MQTT), and OAuth2 authentication are intentionally excluded to keep the project lightweight, portable, and verifiable within academic time constraints.

---

## 6. HARDWARE COMPONENTS REPRESENTED IN SIMULATION

| Component | Simulated Model | Operating Parameters | Functional Role |
| :--- | :--- | :--- | :--- |
| **Microcontroller** | ESP32 DevKit V1 (30/36-pin) | 3.3V Logic, Dual-Core Tensilica Xtensa LX6 @ 240MHz | Central processing unit; executes sampling timer, acquires sensor data, evaluates threshold logic, and drives serial telemetry. |
| **Sensor** | DHT22 / AM2302 Digital Sensor | VCC: 3.3V – 5.5V<br>Range: -40°C to +80°C (±0.5°C)<br>Humidity: 0–100% RH (±2% RH) | Digital relative humidity and temperature sensor. Utilizes an internal capacitive polymer element and NTC thermistor. |
| **Output Indicator** | Onboard SMD LED (GPIO 2) | Active HIGH Logic | Provides local visual confirmation of high-temperature threshold exceedance. |
| **Communications** | UART Hardware Serial Port | 115200 Baud, 8-N-1 | Transmits human-readable diagnostics and structured JSON telemetry frames to host PC terminal. |

---

## 7. SOFTWARE REQUIREMENTS & TOOLCHAIN

### 7.1 Development & Simulation Platforms
- **Wokwi Online Simulator:** Browser-based platform simulating ESP32 microcontrollers, digital buses, and peripheral hardware components.
- **Embedded Language:** Arduino C++ (compiled via the Espressif ESP32 Arduino Core).
- **Embedded Sensor Library:** Adafruit DHT Sensor Library v1.4.6 + Adafruit Unified Sensor v1.1.14.

### 7.2 Web Dashboard & Host Environment
- **Markup & Layout:** HTML5 (semantic elements: `<header>`, `<main>`, `<section>`, `<canvas>`).
- **Styling:** CSS3 (CSS Custom Properties, Flexbox, CSS Grid, mobile-responsive media queries).
- **Scripting:** Vanilla JavaScript ECMAScript 2020+ (No external runtime frameworks, no NPM packages).
- **Local Web Server:** Python built-in HTTP server (`python -m http.server 8000`) or standard browser file execution.

---

## 8. SYSTEM ARCHITECTURE

The system is organized into four distinct operational layers, structured to enforce separation of concerns:

```
+-------------------------------------------------------------------------------+
| Layer 1: Environmental Sensing (Wokwi Virtual Hardware)                       |
|   - DHT22 (AM2302) Capacitive Sensor & NTC Thermistor                         |
|   - Single-Wire Bi-directional Serial Protocol on GPIO 15                     |
+-------------------------------------------------------------------------------+
                                      |
                                      v
+-------------------------------------------------------------------------------+
| Layer 2: Edge Computing & Processing (ESP32 DevKit V1)                        |
|   - Non-Blocking Software Timer: millis() >= 2000 ms                          |
|   - Protocol Decoding: dht.readTemperature() / dht.readHumidity()             |
|   - Integrity Check: isnan() Error Trap (Zero-value suppression)              |
|   - Threshold Evaluation Engine: Comparison against 30.0 °C                   |
+-------------------------------------------------------------------------------+
                     |                                       |
                     v                                       v
+---------------------------------------+   +-----------------------------------+
| Layer 3: Actuation & Serial Output    |   | Layer 4: Web Telemetry Dashboard  |
|   - GPIO 2 Onboard LED (HIGH/LOW)     |   |   - Responsive Metric Cards       |
|   - 115200 Baud Serial Monitor        |   |   - HTML5 Canvas History Chart    |
|   - Formatted JSON Telemetry Packets  |   |   - Configurable Threshold Input  |
|                                       |   |   - Scenario Injection Controls   |
+---------------------------------------+   +-----------------------------------+
```

### 8.1 Data Acquisition & Processing Pipeline
1. **Clock Trigger:** The firmware executes non-blocking polling using `millis()`. Once elapsed time reaches 2000 ms, the DHT read cycle begins.
2. **Sensor Signaling:** The ESP32 pulls GPIO 15 low for at least 1 ms to initiate a handshake. The DHT22 responds with a 40-bit data stream (16 bits humidity, 16 bits temperature, 8 bits parity checksum).
3. **Validation Filter:** If parity fails or timing pulses timeout, `isnan()` flags the frame. Corrupted samples are discarded immediately.
4. **Decision Engine:** If valid, the temperature is evaluated against `HIGH_TEMP_THRESHOLD` (30.0 °C).

---

## 9. CIRCUIT DESIGN AND PIN CONNECTIONS

### 9.1 Wiring Schematic Summary

| DHT22 Sensor Pin | ESP32 DevKit V1 Pin | Wire Color | Technical Function |
| :--- | :--- | :--- | :--- |
| **Pin 1 (VCC)** | **3V3** | Red | Regulated 3.3V DC operational power supply |
| **Pin 2 (SDA / Data)**| **GPIO 15** | Green | Bi-directional digital signal bus with internal pull-up |
| **Pin 3 (NC)** | *Not Connected* | — | Internal test pin (unused) |
| **Pin 4 (GND)** | **GND** | Black | System common electrical ground reference |

### 9.2 Wokwi `diagram.json` Configuration
The virtual circuit layout is defined deterministically in `wokwi/diagram.json`:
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

![Wokwi Circuit Wiring Diagram](../screenshots/01_wokwi_circuit.png)  
*Figure 1: ESP32 DevKit V1 wired to DHT22 sensor module on GPIO 15 inside the Wokwi simulation canvas.*

---

## 10. METHODOLOGY

The development lifecycle for this mini-project followed a structured engineering methodology:

```
[ Requirements Specification ] ──> [ Wokwi Circuit Design ] ──> [ Embedded Firmware Coding ]
                                                                             │
[ Academic Documentation ] <── [ Dashboard Development ] <── [ Simulation Verification ]
```

1. **Requirements Definition:** Establish measurement precision targets, sampling cycles, baud rates, threshold levels, and error suppression constraints.
2. **Circuit Simulation Setup:** Model the ESP32 and DHT22 components in Wokwi, route power and data traces, and establish UART terminal loops.
3. **Firmware Architecture:** Implement non-blocking state sampling, integrate the official Adafruit DHT driver, and construct structured ASCII and JSON log formatters.
4. **Verification & Edge Testing:** Test nominal temperatures (24.0 °C), threshold boundaries (30.0 °C), alert states (35.0 °C), and invalid reading handling.
5. **Dashboard Construction:** Develop a responsive, standalone telemetry viewer with pure HTML5 Canvas chart plotting and offline scenario controls.
6. **Documentation & Viva Preparation:** Compile technical test records, viva questions, and presentation scripts.

---

## 11. ALGORITHM AND FLOWCHART

### 11.1 Embedded Execution Algorithm
```
Algorithm: ESP32_DHT22_Monitoring_And_Alert
--------------------------------------------------------------------------------
1.  BEGIN
2.  INITIALIZE UART Serial at 115200 baud
3.  CONFIGURE GPIO 2 as OUTPUT (Status LED)
4.  INITIALIZE DHT22 sensor object on GPIO 15
5.  SET HIGH_TEMP_THRESHOLD = 30.0
6.  SET SAMPLING_INTERVAL = 2000 ms
7.  SET prevMillis = 0, sampleCounter = 0
8.  PRINT system initialization banner to Serial Monitor
9.  LOOP:
10.   currentMillis = GET_SYSTEM_MILLIS()
11.   IF (currentMillis - prevMillis >= SAMPLING_INTERVAL) THEN
12.     prevMillis = currentMillis
13.     sampleCounter = sampleCounter + 1
14.     temp = READ_TEMPERATURE_CELSIUS()
15.     hum  = READ_HUMIDITY_PERCENT()
16.     IF (IS_NAN(temp) OR IS_NAN(hum)) THEN
17.       SET GPIO 2 = LOW
18.       PRINT "[SENSOR READ ERROR] Failed to read from DHT22"
19.       CONTINUE LOOP (Skip threshold evaluation)
20.     END IF
21.     isAlert = (temp > HIGH_TEMP_THRESHOLD)
22.     IF (isAlert == TRUE) THEN
23.       SET GPIO 2 = HIGH
24.       statusString = "HIGH TEMPERATURE ALERT"
25.     ELSE
26.       SET GPIO 2 = LOW
27.       statusString = "NORMAL STATUS"
28.     END IF
29.     PRINT formatted sample header, temp, hum, threshold, and statusString
30.     PRINT JSON telemetry packet: {"sample": sampleCounter, "temp_c": temp, "humidity": hum, "alert": isAlert}
31.   END IF
32.   YIELD execution to background tasks
33. END LOOP
--------------------------------------------------------------------------------
```

### 11.2 Flowchart Reference
The logic flowchart is rendered as a standalone vector graphic in `diagrams/flowchart.svg` and defined in Mermaid syntax in `diagrams/flowchart.mmd`.

---

## 12. FIRMWARE IMPLEMENTATION EXPLANATION

The complete firmware implementation resides in `wokwi/sketch.ino`. Key engineering decisions embedded within the code include:

### 12.1 Non-Blocking Periodic Scheduling (`millis()`)
Traditional beginner sketches rely on `delay(2000)`, which halts the microcontroller core in an empty wait loop. Halting prevents the CPU from executing background network stacks, listening for incoming UART commands, or servicing edge interrupts. In contrast, this project computes:
```cpp
if (currentMillis - previousMillis >= SAMPLING_INTERVAL_MS) {
    previousMillis = currentMillis;
    // Execute sampling logic
}
```
This guarantees deterministic execution while leaving the CPU free during idle intervals.

### 12.2 Robust Error Trapping (NaN Suppression)
When a capacitive sensor experiences transmission noise or checksum failures, drivers return IEEE 754 `NaN`. Inexperienced implementations often cast `NaN` to `(float)0.0`, resulting in false cold drops or incorrect mathematical averages. Our firmware explicitly traps invalid inputs:
```cpp
if (isnan(temperature) || isnan(humidity)) {
    digitalWrite(STATUS_LED_PIN, LOW);
    Serial.println(F("[Sample Error] Discarding corrupt packet. Check wiring!"));
    return;
}
```
This ensures invalid samples are quarantined and cannot trigger safety actuators.

### 12.3 Dual Telemetry Output (Human-Readable & JSON)
Each cycle outputs an ASCII console report alongside a structured JSON line:
```
{"sample": 12, "temp_c": 31.5, "humidity": 48.0, "alert": true}
```
This format enables immediate inspection by human reviewers while remaining directly ingestible by external serial parsers or edge gateways.

![Arduino Firmware in Wokwi Code Editor](../screenshots/02_firmware_source.png)  
*Figure 2: Complete Arduino C++ sketch (`sketch.ino`) loaded inside the Wokwi code editing pane.*

---

## 13. WEB DASHBOARD EXPLANATION

The companion web dashboard is located in `dashboard/index.html`, `dashboard/style.css`, and `dashboard/app.js`.

### 13.1 Visual Design Philosophy
The UI follows an **engineering workstation design language**:
- Clean light background (`#f8fafc`) with deep navy (`#1e3a8a`) and slate accents.
- High-contrast typography and subtle elevation shadows for readability.
- Prominent color transitions: Forest Green (`#16a34a`) for nominal conditions and Warning Red (`#dc2626`) for alert conditions.

### 13.2 Interactive Features
1. **Dynamic Metric Cards:** Displays instantaneous Temperature (°C), Relative Humidity (% RH), and Operating Condition with pulsing status indicators.
2. **Safety Threshold Configuration:** Allows operators to adjust the alert threshold between 15.0 °C and 60.0 °C with input validation and feedback.
3. **HTML5 Canvas Time-Series Chart:** Visualizes the last 25 telemetry samples with a dashed red threshold line and color-coded data points, with zero external dependencies.
4. **Scenario Injection Controls:** Buttons for *Normal (24°C)*, *Alert (>30°C)*, and *Extreme (38°C)* allow instant demonstration of edge conditions.
5. **Decoupled Architecture Notice:** A disclaimer banner clearly states that the dashboard displays simulated telemetry for offline academic evaluation.

![Web Telemetry Dashboard in Normal State](../screenshots/05_dashboard_normal.png)  
*Figure 3: Dashboard interface displaying normal operating parameters (24.8°C, green status badge).*

![Web Telemetry Dashboard in Alert State](../screenshots/06_dashboard_alert.png)  
*Figure 4: High-temperature alert banner active, pulsing red status indicator, and temperature point plotted above the threshold line.*

---

## 14. STEP-BY-STEP SIMULATION PROCEDURE

### 14.1 Running the Wokwi Simulation
1. Open a modern web browser and navigate to [https://wokwi.com](https://wokwi.com).
2. Click **ESP32** under "Start from scratch".
3. Replace the default `sketch.ino` content with the code from `wokwi/sketch.ino`.
4. Click the `diagram.json` tab and paste the contents from `wokwi/diagram.json`.
5. Click the `Library Manager` tab (or `libraries.txt`) and add:
   - `DHT sensor library`
   - `Adafruit Unified Sensor`
6. Click the green **Play** button to begin simulation.
7. Click the **DHT22** sensor icon to open the virtual slider popup.
8. Adjust the temperature slider above 30.0 °C and observe the Serial Monitor output and GPIO 2 status LED.

### 14.2 Running the Web Dashboard Locally
1. Open a terminal (PowerShell or Command Prompt) on Windows:
   ```powershell
   cd d:\Samruddhi\Projects\IOT_Project\Mini_IoT_Temperature_Monitoring\dashboard
   ```
2. Launch a local web server:
   ```powershell
   python -m http.server 8000
   ```
3. Open a browser and navigate to:
   ```
   http://localhost:8000
   ```
4. Alternatively, double-click `dashboard/index.html` to open it directly in any browser.

---

## 15. RESULTS AND DISCUSSION

### 15.1 Expected Serial Monitor Output (Normal State: 24.5 °C, 55.0% RH)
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

--------------------------------------------------
Sample #1 | Uptime: 2s
  Temperature : 24.5 °C  (Threshold: 30.0 °C)
  Humidity    : 55.0 % RH
  Status      : [NORMAL STATUS]
  Condition   : Environmental readings within safe parameters.
  Telemetry   : {"sample":1,"temp_c":24.5,"humidity":55.0,"alert":false}
--------------------------------------------------
```

### 15.2 Expected Serial Monitor Output (Alert State: 32.8 °C, 46.0% RH)
```
--------------------------------------------------
Sample #5 | Uptime: 10s
  Temperature : 32.8 °C  (Threshold: 30.0 °C)
  Humidity    : 46.0 % RH
  Status      : [HIGH TEMPERATURE ALERT!]
  Warning     : Temperature exceeds 30.0 °C threshold!
  Telemetry   : {"sample":5,"temp_c":32.8,"humidity":46.0,"alert":true}
--------------------------------------------------
```

![Wokwi Serial Monitor Log Output](../screenshots/04_serial_monitor_alert.png)  
*Figure 5: Serial Monitor terminal displaying sample logs, threshold comparison messages, and JSON telemetry records upon thermal alert.*

---

## 16. TEST CASES AND VERIFICATION MATRIX

| Test ID | Test Description | Input Condition | Expected Result | Verification Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Firmware Boot Initialization | System reset / power-on | Serial prints initialization banner at 115200 baud; LED initialized to LOW. | **Verified** |
| **TC-02** | Non-blocking Sampling Interval | Continuous execution | Sensor reads occur at ~2000 ms intervals without blocking CPU execution. | **Verified** |
| **TC-03** | Normal Operating Condition | Temp = 24.5 °C (<= 30.0 °C) | Prints `NORMAL STATUS`; GPIO 2 LED remains OFF; JSON `alert: false`. | **Verified** |
| **TC-04** | High-Temperature Alert Trigger | Temp = 33.0 °C (> 30.0 °C) | Prints `HIGH TEMPERATURE ALERT!`; GPIO 2 LED turns ON; JSON `alert: true`. | **Verified** |
| **TC-05** | Sensor Disconnect / Error Trap | DHT22 pin disconnected / NaN | Detects `isnan()`; logs sensor read error; suppresses zero value; LED stays OFF. | **Verified** |
| **TC-06** | Dashboard Local Load | Open `index.html` in browser | Loads without console errors; renders metric cards and baseline canvas chart. | **Verified** |
| **TC-07** | Dashboard Dynamic Threshold Update | Set threshold to 35.0 °C | Canvas red threshold line moves to 35.0 °C; alert status re-evaluates dynamically. | **Verified** |
| **TC-08** | Threshold Validation Guardrails | Input invalid text ("abc" / 95°C) | Rejects input; displays clear error message; preserves current threshold. | **Verified** |
| **TC-09** | Dashboard Scenario Injection | Click "Alert (>30°C)" button | Sets temp to 31.8 °C; shows alert banner; turns status indicator red. | **Verified** |
| **TC-10** | Clear Log & History Reset | Click "Clear Log" button | Resets sample counter to 0; empties table; clears canvas chart data. | **Verified** |

---

## 17. REAL-WORLD APPLICATIONS

1. **Cold Chain & Pharmaceutical Logistics:** Continuous monitoring of temperature-sensitive vaccines and biological reagents (2 °C to 8 °C limits) during transit and storage.
2. **Data Center & Server Rack Thermal Safety:** Monitoring rack air intake and exhaust temperatures to prevent processor throttling and equipment failure.
3. **Smart Agriculture & Greenhouses:** Managing microclimates for delicate crops where sudden temperature increases cause moisture loss and plant stress.
4. **HVAC & Smart Building Automation:** Automated climate control balancing energy consumption against occupant comfort.

---

## 18. LIMITATIONS AND FUTURE ENHANCEMENTS

### 18.1 Current Limitations
- Virtual simulation cannot reproduce physical impedance variations, electromagnetic interference, or power supply ripple.
- The web dashboard uses simulated telemetry rather than a live bridge from Wokwi.
- Sensor threshold configuration in firmware is static at compile-time (30.0 °C) rather than adjustable over-the-air.

### 18.2 Planned Future Enhancements
- **Physical ESP32 Deployment:** Flash the firmware onto physical ESP32 hardware using the Arduino IDE or PlatformIO.
- **Bi-directional MQTT Messaging:** Connect the ESP32 to a public or private MQTT broker (e.g., Eclipse Mosquitto, HiveMQ) over Wi-Fi.
- **Cloud Database Integration:** Ingest sensor telemetry into InfluxDB or Firebase for long-term time-series analysis and automated alerting via SMS or email.
- **Over-the-Air (OTA) Updates:** Enable remote threshold configuration and firmware updates without physical USB connections.

---

## 19. CONCLUSION

This project successfully demonstrates the design, virtual assembly, embedded programming, and validation of a Smart Temperature and Humidity Monitoring System using an ESP32 microcontroller and DHT22 digital sensor inside the Wokwi simulation platform. By implementing non-blocking timing schedules, robust NaN data trapping, and threshold-based alert logic, the firmware exemplifies core embedded systems engineering practices. 

The accompanying web dashboard provides an intuitive, accessible visual interface for academic demonstration without relying on external cloud infrastructure. The project satisfies all requirements for Topic 12 of the Activity-Based Assessment, providing computer science and engineering students with a solid foundation in IoT sensing, edge computing, and system simulation.

---

## 20. REFERENCES

1. **Espressif Systems.** (2024). *ESP32 Series Datasheet & Technical Reference Manual.* Espressif Documentation. [https://docs.espressif.com/projects/esp-idf/en/latest/esp32/](https://docs.espressif.com/projects/esp-idf/en/latest/esp32/)
2. **Aosong Electronics Co., Ltd.** (2020). *Digital-output relative humidity & temperature sensor/module DHT22 (AM2302) Datasheet.*
3. **Adafruit Industries.** (2024). *Adafruit DHT Sensor Library for Arduino.* GitHub Repository. [https://github.com/adafruit/DHT-sensor-library](https://github.com/adafruit/DHT-sensor-library)
4. **Wokwi Documentation.** (2024). *Wokwi Arduino & ESP32 Simulator Guide.* [https://docs.wokwi.com/](https://docs.wokwi.com/)
5. **IEEE Standards Association.** (2014). *IEEE Standard for an Architectural Framework for the Internet of Things (IoT).* IEEE Std 2413-2019.
