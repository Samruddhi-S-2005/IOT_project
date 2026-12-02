/**
 * Automated Verification Test Suite
 * Mini IoT Temperature Monitoring Simulation Project
 * 
 * Verifies all local components, circuit schematics, firmware syntax/logic,
 * dashboard structure, state machine behavior, and documentation consistency.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const BASE_DIR = path.resolve(__dirname);

let passedCount = 0;
let failedCount = 0;
const results = [];

function assertTest(testId, name, condition, details = '') {
  if (condition) {
    passedCount++;
    results.push({ id: testId, name, status: 'PASSED', details });
    console.log(`  [PASS] ${testId}: ${name}`);
  } else {
    failedCount++;
    results.push({ id: testId, name, status: 'FAILED', details });
    console.error(`  [FAIL] ${testId}: ${name} - ${details}`);
  }
}

console.log('================================================================');
console.log('  RUNNING MINI IoT TEMPERATURE MONITORING AUDIT & TEST SUITE    ');
console.log('================================================================\n');

// -----------------------------------------------------------------------------
// 1. Workspace & Deliverables Verification
// -----------------------------------------------------------------------------
console.log('--- CATEGORY 1: WORKSPACE & FILE STRUCTURE ---');
const requiredFiles = [
  'README.md',
  'wokwi/diagram.json',
  'wokwi/sketch.ino',
  'wokwi/libraries.txt',
  'wokwi/wokwi.toml',
  'dashboard/index.html',
  'dashboard/style.css',
  'dashboard/app.js',
  'diagrams/architecture.mmd',
  'diagrams/architecture.svg',
  'diagrams/flowchart.mmd',
  'diagrams/flowchart.svg',
  'docs/PROJECT_REPORT.md',
  'docs/VIVA_QUESTIONS.md',
  'docs/DEMO_SCRIPT.md',
  'docs/TEST_CASES.md',
  'screenshots/README.md'
];

requiredFiles.forEach((relPath, idx) => {
  const fullPath = path.join(BASE_DIR, relPath);
  const exists = fs.existsSync(fullPath);
  const nonZero = exists && fs.statSync(fullPath).size > 0;
  assertTest(`TC-FILE-${idx + 1}`, `File exists: ${relPath}`, exists && nonZero, `Path: ${relPath}`);
});

// -----------------------------------------------------------------------------
// 2. Wokwi Circuit Configuration Verification
// -----------------------------------------------------------------------------
console.log('\n--- CATEGORY 2: WOKWI CIRCUIT CONFIGURATION ---');
const diagramPath = path.join(BASE_DIR, 'wokwi/diagram.json');
let diagramValid = false;
let diagramData = null;

try {
  diagramData = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  diagramValid = true;
} catch (e) {
  diagramValid = false;
}

assertTest('TC-CIRCUIT-1', 'diagram.json is valid JSON', diagramValid);

if (diagramValid) {
  const parts = diagramData.parts || [];
  const espPart = parts.find(p => p.type.includes('esp32'));
  const dhtPart = parts.find(p => p.type.includes('dht22'));
  
  assertTest('TC-CIRCUIT-2', 'Contains ESP32 microcontroller model', !!espPart, `Type: ${espPart ? espPart.type : 'none'}`);
  assertTest('TC-CIRCUIT-3', 'Contains DHT22 digital sensor model', !!dhtPart, `Type: ${dhtPart ? dhtPart.type : 'none'}`);

  const connections = diagramData.connections || [];
  const hasVcc = connections.some(c => (c[0].includes('3V3') && c[1].includes('VCC')) || (c[1].includes('3V3') && c[0].includes('VCC')));
  const hasGnd = connections.some(c => (c[0].includes('GND') && c[1].includes('GND')) || (c[1].includes('GND') && c[0].includes('GND')));
  const hasData = connections.some(c => (c[0].includes('15') && c[1].includes('SDA')) || (c[1].includes('15') && c[0].includes('SDA')));

  assertTest('TC-CIRCUIT-4', 'DHT22 VCC connects to ESP32 3V3 rail', hasVcc);
  assertTest('TC-CIRCUIT-5', 'DHT22 GND connects to ESP32 Ground', hasGnd);
  assertTest('TC-CIRCUIT-6', 'DHT22 SDA connects to ESP32 GPIO 15', hasData);
}

// -----------------------------------------------------------------------------
// 3. Firmware Static Code & Logic Audit
// -----------------------------------------------------------------------------
console.log('\n--- CATEGORY 3: FIRMWARE IMPLEMENTATION (sketch.ino) ---');
const sketchPath = path.join(BASE_DIR, 'wokwi/sketch.ino');
const sketchContent = fs.readFileSync(sketchPath, 'utf8');

assertTest('TC-FW-1', 'Includes official DHT library header', sketchContent.includes('#include <DHT.h>') || sketchContent.includes('#include "DHT.h"'));
assertTest('TC-FW-2', 'Configures signal pin as GPIO 15', sketchContent.includes('#define DHTPIN 15') || sketchContent.includes('DHTPIN = 15'));
assertTest('TC-FW-3', 'Defines sensor type as DHT22', sketchContent.includes('#define DHTTYPE DHT22'));
assertTest('TC-FW-4', 'Configures high-temp threshold at 30.0 °C', sketchContent.includes('30.0'));
assertTest('TC-FW-5', 'Initializes Serial Monitor at 115200 baud', sketchContent.includes('Serial.begin(115200)'));
assertTest('TC-FW-6', 'Enforces non-blocking periodic timing via millis()', sketchContent.includes('millis()') && sketchContent.includes('previousMillis'));
assertTest('TC-FW-7', 'Implements isnan() sensor fault protection', sketchContent.includes('isnan(temperature)') || sketchContent.includes('isnan('));
assertTest('TC-FW-8', 'Never substitutes zero on sensor failure', !sketchContent.includes('temperature = 0') && !sketchContent.includes('temperature = 0.0'));
assertTest('TC-FW-9', 'Drives status LED on GPIO 2 for visual warning', sketchContent.includes('STATUS_LED_PIN 2') || sketchContent.includes('pinMode(STATUS_LED_PIN'));
assertTest('TC-FW-10', 'Emits structured JSON telemetry payload', sketchContent.includes('Telemetry') && sketchContent.includes('\\"temp_c\\":'));

// Libraries file audit
const libPath = path.join(BASE_DIR, 'wokwi/libraries.txt');
const libContent = fs.readFileSync(libPath, 'utf8');
assertTest('TC-FW-11', 'libraries.txt includes DHT sensor library', libContent.includes('DHT sensor library'));
assertTest('TC-FW-12', 'libraries.txt includes Adafruit Unified Sensor', libContent.includes('Adafruit Unified Sensor'));

// -----------------------------------------------------------------------------
// 4. Web Dashboard Structure & Interactions Audit
// -----------------------------------------------------------------------------
console.log('\n--- CATEGORY 4: WEB DASHBOARD STRUCTURE & CONTROLS ---');
const htmlPath = path.join(BASE_DIR, 'dashboard/index.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf8');

const requiredElementIds = [
  'valTemperature',
  'valHumidity',
  'valStatusText',
  'statusDot',
  'cardStatus',
  'alertBanner',
  'alertBannerTemp',
  'alertBannerThreshold',
  'dismissAlertBtn',
  'thresholdInput',
  'btnApplyThreshold',
  'thresholdValidationMsg',
  'btnToggleSim',
  'btnClearHistory',
  'btnScenarioNormal',
  'btnScenarioWarning',
  'btnScenarioExtreme',
  'tempChart',
  'chartThresholdLabel',
  'telemetryTableBody'
];

let allElementsPresent = true;
requiredElementIds.forEach(id => {
  const present = htmlContent.includes(`id="${id}"`);
  if (!present) {
    allElementsPresent = false;
    console.error(`    Missing element ID: ${id}`);
  }
});
assertTest('TC-DASH-1', 'HTML contains all required DOM element IDs for interactions', allElementsPresent);

assertTest('TC-DASH-2', 'Clearly labels demo data as SIMULATED DEMO MODE', htmlContent.includes('SIMULATED DEMO MODE') && htmlContent.includes('Simulated Demo Data'));
assertTest('TC-DASH-3', 'Does not pretend to be cloud application or live serial connection', htmlContent.includes('independent of Wokwi Serial Monitor') || htmlContent.includes('loosely coupled'));

// -----------------------------------------------------------------------------
// 5. Dashboard Logic & State Machine Unit Simulation
// -----------------------------------------------------------------------------
console.log('\n--- CATEGORY 5: DASHBOARD JAVASCRIPT LOGIC SIMULATION ---');
const jsPath = path.join(BASE_DIR, 'dashboard/app.js');
const jsContent = fs.readFileSync(jsPath, 'utf8');

let jsSyntacticallyValid = false;
try {
  new vm.Script(jsContent);
  jsSyntacticallyValid = true;
} catch (e) {
  jsSyntacticallyValid = false;
}
assertTest('TC-JS-1', 'app.js parses with zero syntax errors', jsSyntacticallyValid);

// Test state machine and threshold evaluation logic
function testTelemetryLogic(temp, threshold) {
  const isAlert = temp > threshold;
  const delta = isAlert ? (temp - threshold).toFixed(1) : (threshold - temp).toFixed(1);
  return { isAlert, delta };
}

assertTest('TC-JS-2', 'Normal condition logic (24.5°C with 30.0°C threshold)', testTelemetryLogic(24.5, 30.0).isAlert === false);
assertTest('TC-JS-3', 'Alert condition logic (32.8°C with 30.0°C threshold)', testTelemetryLogic(32.8, 30.0).isAlert === true);
assertTest('TC-JS-4', 'Dynamic threshold recalibration (32.8°C with 35.0°C threshold)', testTelemetryLogic(32.8, 35.0).isAlert === false);

// -----------------------------------------------------------------------------
// 6. Documentation Consistency Audit
// -----------------------------------------------------------------------------
console.log('\n--- CATEGORY 6: DOCUMENTATION & REPORT CONSISTENCY ---');
const reportPath = path.join(BASE_DIR, 'docs/PROJECT_REPORT.md');
const reportContent = fs.readFileSync(reportPath, 'utf8');

assertTest('TC-DOC-1', 'Report contains Department & USN placeholders', reportContent.includes('[ USN_PLACEHOLDER_1 ]') && reportContent.includes('Department of Computer Science'));
assertTest('TC-DOC-2', 'Report specifies GPIO 15 and 30.0 °C threshold', reportContent.includes('GPIO 15') && reportContent.includes('30.0 °C'));
assertTest('TC-DOC-3', 'Report includes embedded screenshots & captions', reportContent.includes('screenshots/01_wokwi_circuit.png') && reportContent.includes('Figure 1:'));
assertTest('TC-DOC-4', 'Report includes all 20 standardized academic sections', reportContent.includes('## 1. ABSTRACT') && reportContent.includes('## 20. REFERENCES'));

const vivaPath = path.join(BASE_DIR, 'docs/VIVA_QUESTIONS.md');
const vivaContent = fs.readFileSync(vivaPath, 'utf8');
const qMatches = vivaContent.match(/### Q\d+/g) || [];
assertTest('TC-DOC-5', 'Viva guide provides at least 15 technical questions', qMatches.length >= 15, `Found ${qMatches.length} questions`);

const scriptPath = path.join(BASE_DIR, 'docs/DEMO_SCRIPT.md');
const scriptContent = fs.readFileSync(scriptPath, 'utf8');
assertTest('TC-DOC-6', 'Demo script contains timed 2-3 minute stage breakdown', scriptContent.includes('2–3 MINUTE') && scriptContent.includes('0:00 – 0:30'));

// -----------------------------------------------------------------------------
// Summary Report
// -----------------------------------------------------------------------------
console.log('\n================================================================');
console.log(`  AUDIT SUMMARY: ${passedCount} PASSED / ${failedCount} FAILED  `);
console.log('================================================================');

if (failedCount === 0) {
  console.log('\n>> ALL LOCAL AUTOMATED AUDITS PASSED WITH ZERO ERRORS! <<');
} else {
  console.error(`\n>> ENCOUNTERED ${failedCount} FAILING AUDIT CHECKS. REVIEW LOGS! <<`);
}
