# 2–3 MINUTE LIVE DEMONSTRATION & VIVA SCRIPT
## Mini IoT System Simulation: Smart Temperature & Humidity Monitoring

> **Demonstration Objective:** Confidently present the architecture, firmware logic, Wokwi circuit simulation, and Web Dashboard to examiners within 150–180 seconds.

---

### Timing Breakdown
| Time | Phase | Focus Area |
| :--- | :--- | :--- |
| **0:00 – 0:30** | Introduction & Problem Context | Title, topic, core objectives, and architectural stack |
| **0:30 – 1:15** | Wokwi Simulation & Serial Output | Circuit layout, non-blocking sampling, and normal telemetry |
| **1:15 – 1:50** | Threshold Anomaly & Alert Activation | Simulated temperature spike (>30°C), LED, and alert logs |
| **1:50 – 2:30** | Web Dashboard Demonstration | Interactive controls, threshold adjustments, and canvas chart |
| **2:30 – 2:45** | Conclusion & Viva Handover | Key takeaways and transition to examiner questions |

---

### Step-by-Step Script

#### [0:00 – 0:30] Introduction & Problem Context
*Action:* Stand with the Wokwi project open in one browser tab and the Web Dashboard open in another.

> **Spoken Dialogue:**  
> "Good morning, respected examiners. Today, I am presenting our Activity-Based Continuous Assessment project for **Topic 12: Mini IoT System Simulation — Smart Temperature and Humidity Monitoring**."
> 
> "In embedded IoT applications such as server rack monitoring and cold chain logistics, early automated detection of thermal anomalies is critical. To evaluate this without physical hardware dependencies, we engineered a complete virtual simulation stack utilizing the **ESP32 DevKit V1**, a **DHT22 digital sensor**, and the **Wokwi** simulation engine, accompanied by an offline telemetry dashboard."

---

#### [0:30 – 1:15] Wokwi Circuit & Firmware Architecture
*Action:* Point to the Wokwi circuit diagram in the browser tab.

> **Spoken Dialogue:**  
> "Looking at the circuit layout on screen:
> - The DHT22 sensor is powered from the ESP32’s **3.3V rail** and **GND**.
> - The single-wire bidirectional digital data line connects directly to **GPIO 15**.
> 
> "In the firmware, rather than using blocking `delay()` statements, we implemented non-blocking sampling using `millis()` configured to run every 2.0 seconds—matching the physical refresh rate of the DHT22.
> 
> "Notice the initial Serial Monitor output at 115200 baud. Ambient temperature is currently simulated at 24.5 °C. Because this is below our configured safety threshold of 30.0 °C, the system reports `[NORMAL STATUS]`, the onboard status LED on GPIO 2 remains OFF, and a clean JSON telemetry frame is logged."

---

#### [1:15 – 1:50] Threshold Anomaly & Alert Activation
*Action:* In Wokwi, click the DHT22 sensor to open the slider popup. Drag the temperature slider from 24.5 °C up to **33.5 °C**.

> **Spoken Dialogue:**  
> "Now, let us simulate a thermal anomaly. By adjusting the virtual DHT22 slider above 30.0 °C, watch the immediate response on the next 2-second cycle:
> 
> 1. The edge comparison logic detects that the temperature has exceeded 30.0 °C.
> 2. The Serial Monitor immediately displays a prominent `[HIGH TEMPERATURE ALERT!]` warning.
> 3. The onboard status LED on GPIO 2 illuminates to provide local visual feedback.
> 4. The JSON telemetry payload sets the `alert` flag to `true`.
> 
> "Additionally, our firmware includes strict `isnan()` error handling: if the sensor experiences an electrical fault or disconnects, the system logs a diagnostic warning and suppresses numerical zero substitutions."

---

#### [1:50 – 2:30] Web Telemetry Dashboard Walkthrough
*Action:* Switch to the Web Dashboard browser tab (`http://localhost:8000` or `dashboard/index.html`).

> **Spoken Dialogue:**  
> "To complement the embedded simulation, we developed this responsive Web Telemetry Dashboard using vanilla HTML5, CSS3, and JavaScript, with zero external dependencies.
> 
> "Important architectural note: To preserve engineering integrity, this dashboard is decoupled and runs in **Simulated Demo Mode** for offline presentation, clearly marked by the top status badge.
> 
> "Notice the features:
> - **Real-Time KPI Cards:** Showing instantaneous temperature, relative humidity, and operating condition.
> - **Interactive Scenarios:** Clicking the 'Alert (>30°C)' button injects an immediate temperature spike to 31.8 °C. Watch the high-temperature alert banner appear, the status badge turn red, and the metric card reflect the thermal delta.
> - **Canvas History Chart:** A rolling time-series graph dynamically plots each reading against a dashed red threshold line.
> - **Configurable Safety Limits:** If I adjust the threshold from 30.0 °C to 35.0 °C and click 'Apply', the chart reference line updates, and the system automatically returns to normal status because 31.8 °C is now within the new safe operating range."

---

#### [2:30 – 2:45] Conclusion & Viva Handover
*Action:* Look up at the examiners, hands relaxed.

> **Spoken Dialogue:**  
> "To conclude: this project successfully demonstrates digital sensor acquisition, non-blocking sampling, error handling, threshold-based edge alerts, and responsive dashboard visualization—all executed within a portable virtual environment.
> 
> "Thank you for your time. I am now ready for your questions."

---

### Examiner FAQ Quick-Reference Cheat Sheet

| Likely Question | 1-Sentence Answer |
| :--- | :--- |
| **Why not use Arduino Uno?** | ESP32 has a 32-bit dual-core processor at 240 MHz, 520 KB RAM, 3.3V logic, and built-in Wi-Fi/Bluetooth, making it far superior for IoT applications. |
| **Why use DHT22 over DHT11?** | DHT22 has higher accuracy (±0.5°C vs ±2°C), decimal precision, and a wider temperature range (-40°C to +80°C). |
| **Why use `millis()` instead of `delay()`?** | `delay()` completely blocks the CPU; `millis()` enables non-blocking scheduling so the processor remains responsive between readings. |
| **What happens if DHT22 is unplugged?** | `isnan()` catches the invalid reading, logs an error, turns off the alert LED, and prevents false 0.0°C zero substitutions. |
| **Is the dashboard connected to Wokwi?** | No, the dashboard is decoupled and runs in simulated demo mode for offline evaluation without requiring a serial bridge daemon or cloud broker. |
