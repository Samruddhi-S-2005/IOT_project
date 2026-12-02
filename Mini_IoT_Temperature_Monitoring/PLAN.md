# Implementation Plan - Mini IoT System Simulation (Smart Temperature & Humidity Monitoring)

## Target Architecture & Directory Layout
```
Mini_IoT_Temperature_Monitoring/
├── README.md
├── wokwi/
│   ├── diagram.json          # Wokwi ESP32 + DHT22 circuit wiring
│   ├── sketch.ino            # Arduino C++ firmware with 30°C threshold & error handling
│   ├── libraries.txt         # Required Arduino libraries for Wokwi
│   └── wokwi.toml            # Wokwi CLI / runner configuration
├── dashboard/
│   ├── index.html            # Responsive HTML5 monitoring dashboard
│   ├── style.css             # Light theme with navy/dark-blue accents
│   └── app.js                # Vanilla JS offline demo simulator, chart & alert controls
├── diagrams/
│   ├── architecture.mmd      # System architecture diagram (Mermaid)
│   ├── architecture.svg      # Rendered vector diagram
│   ├── flowchart.mmd         # Firmware execution algorithm flowchart (Mermaid)
│   └── flowchart.svg         # Rendered vector flowchart
├── docs/
│   ├── PROJECT_REPORT.md     # Academic project report (8-12 page structure)
│   ├── VIVA_QUESTIONS.md     # 20+ Viva Q&A with deep conceptual explanations
│   ├── DEMO_SCRIPT.md        # 2-3 minute presentation & live demo walkthrough
│   └── TEST_CASES.md         # Comprehensive test suite (Verified vs Manual)
└── screenshots/
    └── README.md             # Screenshot guide with captions & placeholders
```

## Key Technical Specifications
- **Microcontroller**: ESP32 DevKit V1 (30 pins / 36 pins compatible)
- **Sensor**: DHT22 (AM2302) Digital Temperature and Humidity Sensor
- **Pinout**:
  - DHT22 VCC -> ESP32 3V3
  - DHT22 GND -> ESP32 GND
  - DHT22 SDA -> ESP32 GPIO 15
- **Threshold**: 30.0 °C (Configurable constant)
- **Serial Baud**: 115200 baud
- **Sampling Interval**: 2000 ms (DHT22 specification requirement)
- **Dashboard**: Zero-dependency HTML5 / CSS3 / Vanilla JS (with pure HTML5 Canvas dynamic history chart)
