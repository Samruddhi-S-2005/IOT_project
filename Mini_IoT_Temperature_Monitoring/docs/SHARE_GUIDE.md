# TEAM SHARING & PRESENTATION HANDOVER GUIDE
## Mini IoT System Simulation: Smart Temperature & Humidity Monitoring

This guide provides everything needed to share the project with teammates, divide presentation responsibilities, and assemble final submission deliverables.

---

## 1. Ready-to-Send Project Archive

A compressed submission archive has been generated at the root of your workspace:

> **File:** `Mini_IoT_Temperature_Monitoring_Submission.zip`  
> **Location:** `d:\Samruddhi\Projects\IOT_Project\Mini_IoT_Temperature_Monitoring_Submission.zip`  
> **Size:** ~60 KB (self-contained, includes all code, diagrams, dashboard, and reports)

### How to Send to Teammates:
- **WhatsApp Web / Telegram:** Drag and drop `Mini_IoT_Temperature_Monitoring_Submission.zip` directly into your project group.
- **Google Drive / OneDrive:** Upload the ZIP file and share the link with `Viewer` or `Editor` permissions.
- **Email:** Attach the ZIP file to an email addressed to your teammates and project guide.

---

## 2. Step-by-Step Screenshot Checklist

Use the Windows Snipping Tool shortcut **`Win + Shift + S`** to take clean rectangular screenshots. Save them into the `screenshots/` directory:

| # | Screenshot Filename | Target Window / Screen | What Should Be Visibly Shown |
| :-: | :--- | :--- | :--- |
| **1** | `01_wokwi_circuit.png` | Wokwi Canvas | ESP32 board wired to DHT22 (Red 3.3V, Black GND, Green GPIO 15). |
| **2** | `02_firmware_source.png` | Wokwi Code Tab | Top of `sketch.ino` showing `#include <Adafruit_Sensor.h>`, `#include <DHT.h>`, and `HIGH_TEMP_THRESHOLD = 30.0`. |
| **3** | `03_serial_monitor_normal.png` | Wokwi Serial Monitor | Terminal output showing `[NORMAL STATUS]` at ~24.5 °C with onboard LED OFF. |
| **4** | `04_serial_monitor_alert.png` | Wokwi Serial Monitor | DHT22 slider dragged to 34 °C; Serial shows `[HIGH TEMPERATURE ALERT!]` and onboard LED illuminated. |
| **5** | `05_dashboard_normal.png` | Browser (`http://localhost:8000`) | Web dashboard showing green status badge, ambient metrics, and rolling canvas chart. |
| **6** | `06_dashboard_alert.png` | Browser (`http://localhost:8000`) | Click "Alert (>30°C)" button; shows red alert banner, exceedance delta, and red data points. |

---

## 3. How to Share the Live Wokwi Simulation

Your teammates don't need to copy-paste code if you share the live project directly:

1. Open your running project in [wokwi.com](https://wokwi.com).
2. Click the **Save** button in the top menu bar (log in with your GitHub or Google account if prompted).
3. Click the **Share** button in the top-right corner.
4. Copy the unique Wokwi project URL (e.g., `https://wokwi.com/projects/xxxxxxxxxxxx`).
5. Send this link to your teammates. They can run the simulation and adjust the DHT22 slider on any phone, tablet, or laptop without installing any software.

---

## 4. Teammate Division of Labor (2-Person Viva Defense)

| Student | Assigned Role | Topics & Files to Explain |
| :--- | :--- | :--- |
| **Student 1**<br>*(Embedded & Firmware Specialist)* | Circuit & Edge Logic | • Explains ESP32 DevKit V1 architecture and 3.3V GPIO logic.<br>• Explains DHT22 1-wire protocol and pin connections (`diagram.json`).<br>• Explains why `millis()` non-blocking timing is used over `delay()`.<br>• Explains `isnan()` error handling and why zero-substitution is avoided.<br>• Demonstrates the Wokwi simulation and Serial Monitor alert. |
| **Student 2**<br>*(Frontend & Systems Specialist)* | Telemetry & Dashboard | • Explains the 4-layer system architecture (`diagrams/architecture.svg`).<br>• Demonstrates the Web Dashboard (`dashboard/index.html`).<br>• Explains how the HTML5 Canvas chart plots dynamic threshold lines.<br>• Demonstrates threshold recalibration (15°C–60°C) and scenario injections.<br>• Explains the decoupled architecture (offline simulated demo vs. edge serial). |

---

## 5. Converting `PROJECT_REPORT.md` to PDF or Word

For formal college submission:

### Option A: Via VS Code Markdown PDF Extension (Fastest)
1. In VS Code, install the extension **"Markdown PDF"** (by yzane).
2. Open `docs/PROJECT_REPORT.md`.
3. Right-click anywhere in the editor and choose **Markdown PDF: Export (pdf)**.

### Option B: Via Google Docs / Microsoft Word
1. Open `docs/PROJECT_REPORT.md` in any text editor.
2. Press `Ctrl + A` and `Ctrl + C` to copy all text.
3. Open a new Google Doc or Word document, paste (`Ctrl + V`), and apply standard academic formatting (12pt Times New Roman / Arial, 1.5 line spacing).
4. Fill in the title page placeholders (`[ INSTITUTION NAME ]`, `[ STUDENT_NAME ]`, `[ USN ]`).
5. Export as **PDF** for printing or online submission.
