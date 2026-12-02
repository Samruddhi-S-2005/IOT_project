# PROJECT SCREENSHOTS DIRECTORY & CAPTURE GUIDE
## Mini IoT System Simulation: Smart Temperature & Humidity Monitoring

This directory is designated for storing image assets and screenshots captured during your simulation and dashboard testing. These screenshots can be embedded into your project report or presentation slides.

---

## 1. Required Screenshots & Recommended Filenames

| File Name | Mandatory Content Description | Report Caption |
| :--- | :--- | :--- |
| `01_wokwi_circuit.png` | Wokwi canvas showing ESP32 DevKit V1 wired to DHT22 on GPIO 15 (Red 3.3V, Black GND, Green SDA). | *Figure 1: Virtual circuit schematic of ESP32 and DHT22 digital sensor in Wokwi simulator.* |
| `02_firmware_source.png` | Code editor showing the `sketch.ino` file, highlighting `HIGH_TEMP_THRESHOLD = 30.0` and `millis()` logic. | *Figure 2: Arduino C++ firmware implementation with non-blocking timing and error handling.* |
| `03_serial_monitor_normal.png` | Serial Monitor showing normal readings (e.g. 24.5 °C, `[NORMAL STATUS]`, JSON payload). | *Figure 3: Wokwi Serial Monitor output displaying nominal environmental telemetry.* |
| `04_serial_monitor_alert.png` | Serial Monitor showing a temperature reading above 30.0 °C with `[HIGH TEMPERATURE ALERT!]` warning. | *Figure 4: Wokwi Serial Monitor output and GPIO 2 status LED activation upon thermal alert.* |
| `05_dashboard_normal.png` | Web dashboard running in browser with normal metrics (24.8 °C, green status dot, Canvas chart). | *Figure 5: Web telemetry dashboard in normal operating mode displaying ambient parameters.* |
| `06_dashboard_alert.png` | Web dashboard showing active alert banner, pulsing red alert indicator, and point above threshold. | *Figure 6: Web telemetry dashboard displaying dynamic high-temperature alert banner and exceedance point.* |

---

## 2. Step-by-Step Instructions to Capture Screenshots on Windows

### Method 1: Using Windows Snipping Tool (Recommended)
1. Open the target window (Wokwi tab in your browser or your local Web Dashboard).
2. Press `Win + Shift + S` on your keyboard.
3. Select **Window Snip** or drag a rectangle across the relevant area.
4. Click the notification popup to open the Snipping Tool editor.
5. Click **Save As** (`Ctrl + S`) and save the file into this folder:
   `d:\Samruddhi\Projects\IOT_Project\Mini_IoT_Temperature_Monitoring\screenshots\`
   using the filenames listed in the table above.

### Method 2: Active Window Screenshot
1. Click the active browser window.
2. Press `Alt + Print Screen` to copy an exact capture of the active window to your clipboard.
3. Open **Paint** (`Win + R`, type `mspaint`, press Enter).
4. Press `Ctrl + V` to paste.
5. Save as PNG into the `screenshots/` directory.

---

## 3. How to Embed Screenshots into `docs/PROJECT_REPORT.md`

In `docs/PROJECT_REPORT.md`, replace each `[ SCREENSHOT PLACEHOLDER X ]` block with standard Markdown image syntax:

```markdown
![Wokwi Circuit Wiring Diagram](../screenshots/01_wokwi_circuit.png)
*Figure 1: Virtual circuit schematic of ESP32 and DHT22 digital sensor in Wokwi simulator.*
```
