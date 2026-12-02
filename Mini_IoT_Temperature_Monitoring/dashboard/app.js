/**
 * Mini IoT System Simulation - Smart Temperature & Humidity Monitoring
 * Dashboard Logic (Vanilla JavaScript - Zero Dependencies)
 * 
 * Objective:
 *   Simulates periodic sensor telemetry (every 2s matching DHT22 physical spec),
 *   evaluates configurable safety thresholds, updates dynamic canvas chart,
 *   manages responsive alerts, and logs chronological historical records.
 */

(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // State Management
  // ---------------------------------------------------------------------------
  const state = {
    threshold: 30.0,            // Default high-temperature threshold in °C
    currentTemp: 24.8,          // Current temperature in °C
    currentHumidity: 52.0,      // Current humidity in % RH
    sampleCount: 0,             // Number of samples recorded
    isRunning: true,            // Telemetry generator timer state
    alertDismissed: false,      // Tracks manual user dismissal of banner
    history: [],                // Telemetry history buffer (max 25 records)
    maxHistorySize: 25,
    timerId: null
  };

  // ---------------------------------------------------------------------------
  // DOM Elements
  // ---------------------------------------------------------------------------
  const elements = {
    // Metrics
    valTemperature: document.getElementById('valTemperature'),
    valHumidity: document.getElementById('valHumidity'),
    valStatusText: document.getElementById('valStatusText'),
    statusDot: document.getElementById('statusDot'),
    tempDelta: document.getElementById('tempDelta'),
    tempThresholdTag: document.getElementById('tempThresholdTag'),
    humidityComfortTag: document.getElementById('humidityComfortTag'),
    lastUpdatedTime: document.getElementById('lastUpdatedTime'),
    samplesCountTag: document.getElementById('samplesCountTag'),
    cardStatus: document.getElementById('cardStatus'),

    // Alert Banner
    alertBanner: document.getElementById('alertBanner'),
    alertBannerTemp: document.getElementById('alertBannerTemp'),
    alertBannerThreshold: document.getElementById('alertBannerThreshold'),
    dismissAlertBtn: document.getElementById('dismissAlertBtn'),

    // Controls
    thresholdInput: document.getElementById('thresholdInput'),
    btnApplyThreshold: document.getElementById('btnApplyThreshold'),
    thresholdValidationMsg: document.getElementById('thresholdValidationMsg'),
    btnToggleSim: document.getElementById('btnToggleSim'),
    btnClearHistory: document.getElementById('btnClearHistory'),
    btnScenarioNormal: document.getElementById('btnScenarioNormal'),
    btnScenarioWarning: document.getElementById('btnScenarioWarning'),
    btnScenarioExtreme: document.getElementById('btnScenarioExtreme'),

    // Chart & Table
    canvas: document.getElementById('tempChart'),
    chartThresholdLabel: document.getElementById('chartThresholdLabel'),
    tableBody: document.getElementById('telemetryTableBody')
  };

  // Canvas 2D Rendering Context
  const ctx = elements.canvas.getContext('2d');

  // ---------------------------------------------------------------------------
  // Telemetry Generation (Simulated DHT22 Sensor Model)
  // ---------------------------------------------------------------------------
  function generateNextSample(targetTemp = null, targetHum = null) {
    if (targetTemp !== null) {
      state.currentTemp = parseFloat(targetTemp.toFixed(1));
    } else {
      // Natural ambient fluctuation: small random walk step (-0.3 to +0.3 °C)
      const deltaTemp = (Math.random() - 0.48) * 0.5;
      state.currentTemp = parseFloat(Math.max(16.0, Math.min(48.0, state.currentTemp + deltaTemp)).toFixed(1));
    }

    if (targetHum !== null) {
      state.currentHumidity = parseFloat(targetHum.toFixed(1));
    } else {
      // Natural relative humidity drift: inverse relationship with temperature
      const deltaHum = (Math.random() - 0.5) * 0.8;
      state.currentHumidity = parseFloat(Math.max(25.0, Math.min(95.0, state.currentHumidity + deltaHum)).toFixed(1));
    }

    state.sampleCount++;
    const isAlert = state.currentTemp > state.threshold;
    const now = new Date();
    const timeString = now.toTimeString().split(' ')[0]; // HH:MM:SS format

    const record = {
      sampleId: state.sampleCount,
      timestamp: timeString,
      temperature: state.currentTemp,
      humidity: state.currentHumidity,
      isAlert: isAlert,
      threshold: state.threshold
    };

    // Maintain bounded history buffer
    state.history.push(record);
    if (state.history.length > state.maxHistorySize) {
      state.history.shift();
    }

    // Refresh UI Components
    updateMetricsUI(record);
    updateAlertUI(isAlert);
    appendTableRow(record);
    renderChart();
  }

  // ---------------------------------------------------------------------------
  // UI Metric Updates
  // ---------------------------------------------------------------------------
  function updateMetricsUI(record) {
    // 1. Temperature Card
    elements.valTemperature.textContent = record.temperature.toFixed(1);
    elements.tempThresholdTag.textContent = `Threshold: ${state.threshold.toFixed(1)}°C`;

    if (record.isAlert) {
      const diff = (record.temperature - state.threshold).toFixed(1);
      elements.tempDelta.textContent = `+${diff}°C above threshold`;
      elements.tempDelta.style.color = 'var(--danger)';
    } else {
      const margin = (state.threshold - record.temperature).toFixed(1);
      elements.tempDelta.textContent = `${margin}°C safety margin`;
      elements.tempDelta.style.color = 'var(--text-muted)';
    }

    // 2. Humidity Card
    elements.valHumidity.textContent = record.humidity.toFixed(1);
    if (record.humidity < 35.0) {
      elements.humidityComfortTag.textContent = 'Dry Air';
      elements.humidityComfortTag.style.background = '#fef3c7';
      elements.humidityComfortTag.style.color = '#b45309';
    } else if (record.humidity > 65.0) {
      elements.humidityComfortTag.textContent = 'High Humidity';
      elements.humidityComfortTag.style.background = '#e0f2fe';
      elements.humidityComfortTag.style.color = '#0369a1';
    } else {
      elements.humidityComfortTag.textContent = 'Comfortable';
      elements.humidityComfortTag.style.background = '#dcfce7';
      elements.humidityComfortTag.style.color = '#15803d';
    }

    // 3. Status Card
    if (record.isAlert) {
      elements.cardStatus.classList.add('alert-mode');
      elements.statusDot.classList.add('alert');
      elements.valStatusText.classList.add('alert');
      elements.valStatusText.textContent = 'HIGH TEMP ALERT';
    } else {
      elements.cardStatus.classList.remove('alert-mode');
      elements.statusDot.classList.remove('alert');
      elements.valStatusText.classList.remove('alert');
      elements.valStatusText.textContent = 'NORMAL STATUS';
    }

    elements.lastUpdatedTime.textContent = `Updated: ${record.timestamp}`;
    elements.samplesCountTag.textContent = `${state.sampleCount} samples`;
  }

  // ---------------------------------------------------------------------------
  // Alert Banner Management
  // ---------------------------------------------------------------------------
  function updateAlertUI(isAlert) {
    if (isAlert) {
      elements.alertBannerTemp.textContent = state.currentTemp.toFixed(1);
      elements.alertBannerThreshold.textContent = state.threshold.toFixed(1);
      if (!state.alertDismissed) {
        elements.alertBanner.classList.remove('hidden');
      }
    } else {
      // Normal state automatically clears alert notice and resets dismissal state
      elements.alertBanner.classList.add('hidden');
      state.alertDismissed = false;
    }
  }

  // ---------------------------------------------------------------------------
  // Telemetry History Table
  // ---------------------------------------------------------------------------
  function appendTableRow(record) {
    const row = document.createElement('tr');
    
    const badgeClass = record.isAlert ? 'table-badge alert' : 'table-badge normal';
    const statusText = record.isAlert ? `ALERT (>${record.threshold.toFixed(1)}°C)` : 'NORMAL';
    const conditionText = record.isAlert ? 'Thermal Exceedance (Simulated)' : 'Safe Operating Zone (Simulated)';

    row.innerHTML = `
      <td><strong>#${record.sampleId}</strong></td>
      <td>${record.timestamp}</td>
      <td style="font-weight: 600; color: ${record.isAlert ? 'var(--danger)' : 'var(--text-main)'};">
        ${record.temperature.toFixed(1)} °C
      </td>
      <td>${record.humidity.toFixed(1)} %</td>
      <td><span class="${badgeClass}">${statusText}</span></td>
      <td>${conditionText}</td>
    `;

    // Prepend row so newest reading is always visible at the top
    elements.tableBody.insertBefore(row, elements.tableBody.firstChild);

    // Limit visible DOM rows to 25 to preserve browser performance
    while (elements.tableBody.children.length > state.maxHistorySize) {
      elements.tableBody.removeChild(elements.tableBody.lastChild);
    }
  }

  // ---------------------------------------------------------------------------
  // Real-Time HTML5 Canvas Chart Renderer
  // ---------------------------------------------------------------------------
  function renderChart() {
    const canvas = elements.canvas;
    const width = canvas.parentElement.clientWidth;
    const height = 260;

    // Handle high-DPI (Retina) displays cleanly
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.resetTransform ? ctx.resetTransform() : ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    // Padding geometry
    const padLeft = 45;
    const padRight = 20;
    const padTop = 20;
    const padBottom = 35;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    // Clear background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    if (state.history.length === 0) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '14px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Awaiting sensor telemetry data...', width / 2, height / 2);
      return;
    }

    // Determine Y-axis dynamic range (minimum 15°C to 45°C or padded)
    const temps = state.history.map(r => r.temperature);
    const minRecorded = Math.min(...temps, state.threshold - 2);
    const maxRecorded = Math.max(...temps, state.threshold + 2);
    const minY = Math.floor(Math.min(18, minRecorded) / 5) * 5;
    const maxY = Math.ceil(Math.max(36, maxRecorded) / 5) * 5;

    // Coordinate conversion helpers
    const getY = (val) => padTop + chartH - ((val - minY) / (maxY - minY)) * chartH;
    const getX = (idx, total) => total <= 1 ? padLeft + chartW / 2 : padLeft + (idx / (total - 1)) * chartW;

    // 1. Draw horizontal grid lines and Y-axis labels
    const stepY = (maxY - minY) / 4;
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#64748b';
    ctx.font = '11px -apple-system, sans-serif';
    ctx.textAlign = 'right';

    for (let v = minY; v <= maxY; v += stepY) {
      const y = getY(v);
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(padLeft + chartW, y);
      ctx.stroke();

      ctx.fillText(`${v.toFixed(0)}°C`, padLeft - 8, y + 4);
    }

    // 2. Draw Threshold Reference Line (Dashed Red)
    const threshY = getY(state.threshold);
    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(padLeft, threshY);
    ctx.lineTo(padLeft + chartW, threshY);
    ctx.stroke();
    ctx.restore();

    // 3. Draw Gradient Area Fill under Temperature Path
    ctx.beginPath();
    for (let i = 0; i < state.history.length; i++) {
      const x = getX(i, state.history.length);
      const y = getY(state.history[i].temperature);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    const lastX = getX(state.history.length - 1, state.history.length);
    const firstX = getX(0, state.history.length);
    ctx.lineTo(lastX, padTop + chartH);
    ctx.lineTo(firstX, padTop + chartH);
    ctx.closePath();

    const areaGrad = ctx.createLinearGradient(0, padTop, 0, padTop + chartH);
    areaGrad.addColorStop(0, 'rgba(37, 99, 235, 0.18)');
    areaGrad.addColorStop(1, 'rgba(37, 99, 235, 0.01)');
    ctx.fillStyle = areaGrad;
    ctx.fill();

    // 4. Draw Temperature Line Plot
    ctx.beginPath();
    for (let i = 0; i < state.history.length; i++) {
      const x = getX(i, state.history.length);
      const y = getY(state.history[i].temperature);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // 5. Draw Individual Data Point Dots
    for (let i = 0; i < state.history.length; i++) {
      const record = state.history[i];
      const x = getX(i, state.history.length);
      const y = getY(record.temperature);

      ctx.beginPath();
      ctx.arc(x, y, record.isAlert ? 5 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = record.isAlert ? '#dc2626' : '#2563eb';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // 6. Draw X-axis timestamps (subset for clarity)
    ctx.fillStyle = '#64748b';
    ctx.font = '10px -apple-system, sans-serif';
    ctx.textAlign = 'center';

    const stepLabel = Math.max(1, Math.floor(state.history.length / 5));
    for (let i = 0; i < state.history.length; i += stepLabel) {
      const x = getX(i, state.history.length);
      ctx.fillText(state.history[i].timestamp, x, padTop + chartH + 18);
    }
  }

  // ---------------------------------------------------------------------------
  // Event Handlers & Control Binding
  // ---------------------------------------------------------------------------
  function bindEventListeners() {
    // 1. Threshold Configuration Input & Validation
    elements.btnApplyThreshold.addEventListener('click', applyThresholdChange);
    elements.thresholdInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') applyThresholdChange();
    });

    // 2. Alert Dismiss Button
    elements.dismissAlertBtn.addEventListener('click', () => {
      state.alertDismissed = true;
      elements.alertBanner.classList.add('hidden');
    });

    // 3. Simulation Flow Toggle (Play / Pause)
    elements.btnToggleSim.addEventListener('click', () => {
      if (state.isRunning) {
        clearInterval(state.timerId);
        state.isRunning = false;
        elements.btnToggleSim.textContent = 'Resume Stream';
        elements.btnToggleSim.classList.remove('btn-secondary');
        elements.btnToggleSim.classList.add('btn-primary');
      } else {
        startTelemetryLoop();
        state.isRunning = true;
        elements.btnToggleSim.textContent = 'Pause Stream';
        elements.btnToggleSim.classList.remove('btn-primary');
        elements.btnToggleSim.classList.add('btn-secondary');
      }
    });

    // 4. Clear History / Reset Data
    elements.btnClearHistory.addEventListener('click', () => {
      state.history = [];
      state.sampleCount = 0;
      elements.tableBody.innerHTML = '';
      elements.samplesCountTag.textContent = '0 samples';
      renderChart();
    });

    // 5. Environmental Scenarios Injection
    elements.btnScenarioNormal.addEventListener('click', () => {
      state.alertDismissed = false;
      generateNextSample(24.2, 54.0);
    });

    elements.btnScenarioWarning.addEventListener('click', () => {
      state.alertDismissed = false;
      generateNextSample(31.8, 48.0);
    });

    elements.btnScenarioExtreme.addEventListener('click', () => {
      state.alertDismissed = false;
      generateNextSample(38.5, 41.0);
    });

    // 6. Window Resize Handler for responsive canvas
    window.addEventListener('resize', () => {
      renderChart();
    });
  }

  // Threshold validation logic
  function applyThresholdChange() {
    const rawVal = parseFloat(elements.thresholdInput.value);

    // Validation rules: must be valid numeric between 15°C and 60°C
    if (isNaN(rawVal)) {
      showThresholdMessage('Error: Please enter a valid numerical value.', 'error');
      return;
    }
    if (rawVal < 15.0 || rawVal > 60.0) {
      showThresholdMessage('Range error: Threshold must be between 15.0°C and 60.0°C.', 'error');
      return;
    }

    state.threshold = parseFloat(rawVal.toFixed(1));
    elements.chartThresholdLabel.textContent = state.threshold.toFixed(1);
    elements.tempThresholdTag.textContent = `Threshold: ${state.threshold.toFixed(1)}°C`;
    showThresholdMessage(`Success: Safety threshold updated to ${state.threshold.toFixed(1)}°C`, 'success');

    // Re-evaluate current reading against new threshold immediately
    const isAlert = state.currentTemp > state.threshold;
    if (state.history.length > 0) {
      const latest = state.history[state.history.length - 1];
      latest.isAlert = isAlert;
      latest.threshold = state.threshold;
      updateMetricsUI(latest);

      // Update the topmost table row if present to avoid visual lag before next tick
      if (elements.tableBody.firstChild) {
        const badgeSpan = elements.tableBody.firstChild.querySelector('.table-badge');
        const condCell = elements.tableBody.firstChild.children[5];
        if (badgeSpan) {
          badgeSpan.className = isAlert ? 'table-badge alert' : 'table-badge normal';
          badgeSpan.textContent = isAlert ? `ALERT (>${state.threshold.toFixed(1)}°C)` : 'NORMAL';
        }
        if (condCell) {
          condCell.textContent = isAlert ? 'Thermal Exceedance (Simulated)' : 'Safe Operating Zone (Simulated)';
        }
      }
    }
    updateAlertUI(isAlert);
    renderChart();
  }

  function showThresholdMessage(msg, type) {
    elements.thresholdValidationMsg.textContent = msg;
    elements.thresholdValidationMsg.className = `validation-msg ${type}`;
    setTimeout(() => {
      if (elements.thresholdValidationMsg.textContent === msg) {
        elements.thresholdValidationMsg.textContent = '';
      }
    }, 4000);
  }

  // ---------------------------------------------------------------------------
  // Periodic Simulation Loop
  // ---------------------------------------------------------------------------
  function startTelemetryLoop() {
    // Sampling interval: 2000 ms matches DHT22 physical sensor cycle
    state.timerId = setInterval(() => {
      generateNextSample();
    }, 2000);
  }

  // ---------------------------------------------------------------------------
  // Application Bootstrap
  // ---------------------------------------------------------------------------
  function init() {
    bindEventListeners();

    // Populate initial baseline samples for immediate realistic visual render
    const baselineReadings = [
      { temp: 24.1, hum: 55.0 },
      { temp: 24.3, hum: 54.5 },
      { temp: 24.6, hum: 53.8 },
      { temp: 24.9, hum: 53.0 },
      { temp: 25.2, hum: 52.4 }
    ];

    baselineReadings.forEach(item => {
      generateNextSample(item.temp, item.hum);
    });

    // Start background stream
    startTelemetryLoop();
  }

  // Initialize upon DOM readiness
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
