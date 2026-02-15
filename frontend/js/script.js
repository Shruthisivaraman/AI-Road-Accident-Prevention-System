// ========================================================
// AI ROAD ACCIDENT RISK PREDICTION - FRONTEND JAVASCRIPT
// ========================================================
// Handles: Real-time speed monitoring, risk prediction,
// alert generation, API communication, and dashboard updates
// ========================================================

// =========================
// CONFIGURATION & CONSTANTS
// =========================

const API_BASE_URL = 'http://localhost:5000';
const SPEED_THRESHOLD = {
    SAFE: 40,
    MODERATE: 60,
    HIGH: 100
};

let currentSpeed = 0;
let vehicleId = 'VH001';
let isAlertPlaying = false;
let isSimulating = false;
let simulationInterval = null;
let vehicleCounter = 1;

// =========================
// DOM ELEMENTS
// =========================

const speedSlider = document.getElementById('speedSlider');
const speedValue = document.querySelector('.speed-value');
const riskBadge = document.getElementById('riskBadge');
const alertMessage = document.getElementById('alertMessage');
const vehicleIdInput = document.getElementById('vehicleId');
const sendDataBtn = document.getElementById('sendDataBtn');
const simulateBtn = document.getElementById('simulateBtn');
const alertModal = new bootstrap.Modal(document.getElementById('alertModal'));

// Global audio context for alert sounds
let alertAudioContext = null;

// =========================
// INITIALIZE APPLICATION
// =========================

/**
 * Initialize audio context (needed for browser permission)
 */
function initializeAudioContext() {
    if (!alertAudioContext) {
        try {
            alertAudioContext = new (window.AudioContext || window.webkitAudioContext)();
            console.log('🔊 Audio context initialized');
        } catch (error) {
            console.error('Audio context initialization failed:', error);
        }
    }
    return alertAudioContext;
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Application initialized');
    
    // Initialize audio context on user interaction (required by browsers)
    document.addEventListener('click', initializeAudioContext, { once: true });
    document.addEventListener('keydown', initializeAudioContext, { once: true });
    
    // Set up event listeners
    speedSlider.addEventListener('change', updateSpeedDisplay);
    speedSlider.addEventListener('input', liveSpeedUpdate);
    vehicleIdInput.addEventListener('change', () => {
        vehicleId = vehicleIdInput.value || 'VH001';
    });
    sendDataBtn.addEventListener('click', sendSpeedData);
    simulateBtn.addEventListener('click', toggleSimulation);

    // Load initial data
    loadStatistics();
    loadAlerts();
    loadHistory();

    // Refresh data every 5 seconds
    setInterval(() => {
        loadStatistics();
        loadAlerts();
        loadHistory();
    }, 5000);

    // Check server health
    checkServerHealth();
});

// =========================
// SPEED MONITORING & DISPLAY
// =========================

/**
 * Update speed display as slider changes
 */
function liveSpeedUpdate(event) {
    currentSpeed = parseInt(event.target.value);
    updateSpeedDisplay();
}

/**
 * Update the speed display and risk indicator
 */
function updateSpeedDisplay() {
    const speed = currentSpeed;
    
    // Update speed display
    speedValue.textContent = speed;
    
    // Remove all risk classes
    speedValue.classList.remove('danger', 'warning');
    riskBadge.className = 'badge badge-safe';
    
    // Determine risk level and update UI
    if (speed < SPEED_THRESHOLD.SAFE) {
        riskBadge.textContent = '✅ Safe';
        riskBadge.classList = 'badge badge-safe';
        alertMessage.className = 'alert alert-info mb-0';
        alertMessage.innerHTML = '✅ <strong>Safe Speed:</strong> Vehicle moving at safe speed';
        
    } else if (speed >= SPEED_THRESHOLD.SAFE && speed <= SPEED_THRESHOLD.MODERATE) {
        riskBadge.textContent = '⚠️ Moderate';
        riskBadge.classList = 'badge badge-moderate';
        speedValue.classList.add('warning');
        alertMessage.className = 'alert alert-warning mb-0';
        alertMessage.innerHTML = '⚠️ <strong>Caution:</strong> Moderate speed detected - Monitor vehicle';
        
    } else {
        riskBadge.textContent = '🚨 High Risk';
        riskBadge.classList = 'badge badge-high';
        speedValue.classList.add('danger');
        alertMessage.className = 'alert alert-danger mb-0';
        alertMessage.innerHTML = '🚨 <strong>Alert:</strong> High-speed detected! Risk of accident - Send warning to driver';
    }
}

// =========================
// AUTO-SIMULATION ENGINE
// =========================

/**
 * Generate random speed between min and max
 */
function generateRandomSpeed(min = 20, max = 120) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Toggle auto-simulation mode
 */
function toggleSimulation() {
    isSimulating = !isSimulating;

    if (isSimulating) {
        simulateBtn.innerHTML = '<i class="fas fa-stop me-2"></i>Stop Simulation';
        simulateBtn.classList.remove('btn-primary');
        simulateBtn.classList.add('btn-danger');
        speedSlider.disabled = true;
        sendDataBtn.disabled = true;
        vehicleIdInput.disabled = true;

        startSimulation();
    } else {
        simulateBtn.innerHTML = '<i class="fas fa-play me-2"></i>Start Auto-Simulation';
        simulateBtn.classList.remove('btn-danger');
        simulateBtn.classList.add('btn-primary');
        speedSlider.disabled = false;
        sendDataBtn.disabled = false;
        vehicleIdInput.disabled = false;

        stopSimulation();
    }
}

/**
 * Start continuous simulation
 */
function startSimulation() {
    vehicleCounter = 1;
    
    // Simulate new vehicle every 2 seconds
    simulationInterval = setInterval(() => {
        const randomSpeed = generateRandomSpeed();
        const simVehicleId = `CAR-${String(vehicleCounter).padStart(3, '0')}`;
        
        // Send to API
        simulateVehicleSpeed(simVehicleId, randomSpeed);
        
        vehicleCounter++;
    }, 2000);

    console.log('🚀 Simulation started!');
    showAlert('✅ Auto-Simulation started! Data will be generated every 2 seconds', 'success');
}

/**
 * Stop simulation
 */
function stopSimulation() {
    if (simulationInterval) {
        clearInterval(simulationInterval);
    }
    console.log('⏹️ Simulation stopped!');
    showAlert('⏹️ Simulation stopped', 'info');
}

/**
 * Simulate vehicle speed and send to API
 */
async function simulateVehicleSpeed(vehId, speed) {
    try {
        // Update display
        speedSlider.value = speed;
        currentSpeed = speed;
        updateSpeedDisplay();

        // Log simulation
        console.log(`📊 Simulating Vehicle: ${vehId}, Speed: ${speed} km/h`);

        const response = await fetch(`${API_BASE_URL}/api/vehicle-speed`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                vehicleId: vehId,
                speed: speed,
                location: {
                    latitude: 28.7041,
                    longitude: 77.1025,
                    signal: 'Signal-001'
                },
                cameraFeed: 'Traffic-Camera-01'
            })
        });

        const data = await response.json();

        if (data.success) {
            console.log(`✅ API Response: Risk=${data.data.riskLevel}, Alert=${data.data.playAlert}`);

            // If high risk, trigger FULL alert
            if (data.data.playAlert === true) {
                console.log(`🔴 HIGH RISK DETECTED! Playing alert...`);
                triggerAlert(vehId, speed, data.data.riskLevel, data.data.alertMessage);
            } else {
                console.log(`🟢 Safe/Moderate: ${data.data.riskLevel}`);
            }

            // Reload tables after 500ms
            setTimeout(() => {
                loadStatistics();
                loadAlerts();
                loadHistory();
            }, 500);
        }

    } catch (error) {
        console.error('❌ Error in simulation:', error);
    }
}

// =========================

/**
 * Send vehicle speed data to backend server
 */
async function sendSpeedData() {
    try {
        const speed = currentSpeed;
        const vehId = vehicleId;

        // Validate input
        if (!vehId) {
            showAlert('Please enter a vehicle ID', 'danger');
            return;
        }

        if (speed < 0 || speed > 200) {
            showAlert('Speed must be between 0 and 200 km/h', 'danger');
            return;
        }

        // Disable button during request
        sendDataBtn.disabled = true;
        sendDataBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';

        // Send speed data to backend
        const response = await fetch(`${API_BASE_URL}/api/vehicle-speed`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                vehicleId: vehId,
                speed: speed,
                location: {
                    latitude: 28.7041,
                    longitude: 77.1025,
                    signal: 'Signal-001'
                },
                cameraFeed: 'Camera-001'
            })
        });

        const data = await response.json();

        if (data.success) {
            showAlert(`✅ Data sent successfully! Risk: ${data.data.riskLevel}`, 'success');
            
            // If high risk, trigger alert
            if (data.data.playAlert) {
                triggerAlert(vehId, speed, data.data.riskLevel, data.data.alertMessage);
            }

            // Reload data
            setTimeout(() => {
                loadStatistics();
                loadAlerts();
                loadHistory();
            }, 500);

        } else {
            showAlert(`❌ Error: ${data.error}`, 'danger');
        }

    } catch (error) {
        console.error('Error sending speed data:', error);
        showAlert(`❌ Network error: ${error.message}`, 'danger');
    } finally {
        // Re-enable button
        sendDataBtn.disabled = false;
        sendDataBtn.innerHTML = '<i class="fas fa-send me-2"></i>Send Speed Data to Server';
    }
}

// =========================
// ALERT SYSTEM
// =========================

/**
 * Trigger alert system (sound + visual notification)
 */
function triggerAlert(vehicleId, speed, riskLevel, message) {
    if (isAlertPlaying) return;
    isAlertPlaying = true;

    console.log(`🚨 ALERT TRIGGERED - Vehicle: ${vehicleId}, Speed: ${speed} km/h, Risk: ${riskLevel}`);

    // Update modal content
    document.getElementById('alertModalMessage').textContent = `🚨 HIGH SPEED ALERT - ${message}`;
    document.getElementById('alertModalDetails').innerHTML = `
        <h5 style="color: #dc3545; margin: 20px 0;">
            <strong>Vehicle ID:</strong> ${vehicleId}<br>
            <strong>Speed:</strong> ${speed} km/h<br>
            <strong>Risk Level:</strong> <span style="color: red; font-weight: bold;">${riskLevel}</span>
        </h5>
    `;

    // Show modal
    alertModal.show();

    // Play alert sound IMMEDIATELY
    playAlertSound();
    
    // Flash effect on page
    document.body.style.animation = 'none';
    setTimeout(() => {
        document.body.style.animation = 'pageFlash 0.3s ease';
    }, 10);

    // Reset flag when modal closes
    document.getElementById('alertModal').addEventListener('hidden.bs.modal', () => {
        isAlertPlaying = false;
    }, { once: true });
}

/**
 * Generate and play alert sound using Web Audio API
 * LOUD ALARM - Multiple tones
 */
function playAlertSound() {
    try {
        const ctx = initializeAudioContext();
        const now = ctx.currentTime;
        
        // Play repeating alarm pattern (2 seconds total)
        for (let rep = 0; rep < 4; rep++) {
            const startTime = now + (rep * 0.5);
            
            // High frequency tone
            const osc1 = ctx.createOscillator();
            const gain1 = ctx.createGain();
            osc1.connect(gain1);
            gain1.connect(ctx.destination);
            osc1.frequency.value = 1000;
            osc1.type = 'sine';
            gain1.gain.setValueAtTime(0.6, startTime);
            gain1.gain.exponentialRampToValueAtTime(0.01, startTime + 0.25);
            osc1.start(startTime);
            osc1.stop(startTime + 0.25);
            
            // Low frequency tone for contrast
            const osc2 = ctx.createOscillator();
            const gain2 = ctx.createGain();
            osc2.connect(gain2);
            gain2.connect(ctx.destination);
            osc2.frequency.value = 600;
            osc2.type = 'sine';
            gain2.gain.setValueAtTime(0.5, startTime + 0.25);
            gain2.gain.exponentialRampToValueAtTime(0.01, startTime + 0.5);
            osc2.start(startTime + 0.25);
            osc2.stop(startTime + 0.5);
        }
        
        console.log('🔊 ALERT SOUND PLAYING - HIGH RISK DETECTED!');
    } catch (error) {
        console.error('Error playing alert sound:', error);
    }
}

// =========================
// API: LOAD STATISTICS
// =========================

/**
 * Load and display traffic statistics
 */
async function loadStatistics() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/statistics`);
        const data = await response.json();

        if (data.success) {
            const stats = data.statistics;
            
            // Update statistics cards
            document.getElementById('totalVehicles').textContent = stats.totalVehicles;
            document.getElementById('highRisk').textContent = stats.alertedVehicles;
            document.getElementById('safePercentage').textContent = stats.safePercentage;
            
            // Update speed statistics
            document.getElementById('avgSpeed').textContent = Math.round(stats.speedStats.averageSpeed || 0);
            document.getElementById('maxSpeed').textContent = Math.round(stats.speedStats.maxSpeed || 0);
            document.getElementById('minSpeed').textContent = Math.round(stats.speedStats.minSpeed || 0);

            // Update server status
            document.getElementById('serverStatus').textContent = 'Connected';
            document.getElementById('serverStatus').className = 'text-success';
            document.getElementById('lastUpdate').textContent = new Date().toLocaleTimeString();
        }
    } catch (error) {
        console.error('Error loading statistics:', error);
        document.getElementById('serverStatus').textContent = 'Disconnected';
        document.getElementById('serverStatus').className = 'text-danger';
    }
}

// =========================
// API: LOAD ALERTS
// =========================

/**
 * Load and display recent alerts as cards
 */
async function loadAlerts() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/alerts`);
        const data = await response.json();

        if (data.success) {
            const alertsTable = document.getElementById('alertsTable');
            const alertCount = document.getElementById('alertCount');
            
            alertCount.textContent = data.count;

            if (data.count === 0) {
                alertsTable.innerHTML = `
                    <div class="text-center text-muted py-4">
                        <i class="fas fa-inbox"></i> No alerts yet
                    </div>
                `;
                return;
            }

            // Build alert cards
            alertsTable.innerHTML = data.data.map(alert => {
                const time = new Date(alert.timestamp).toLocaleTimeString();
                return `
                    <div class="alert-card">
                        <div class="alert-card-title">
                            <i class="fas fa-exclamation-circle"></i> Speed Alert
                        </div>
                        <div class="alert-card-content">
                            <strong>Speed:</strong> ${alert.speed} km/h | <strong>Risk:</strong> ${alert.riskLevel}
                        </div>
                        <div class="alert-card-time">${time}</div>
                    </div>
                `;
            }).join('');
        }
    } catch (error) {
        console.error('Error loading alerts:', error);
    }
}

// =========================
// API: LOAD HISTORY
// =========================

/**
 * Load and display vehicle history
 */
async function loadHistory() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/history?limit=20`);
        const data = await response.json();

        if (data.success) {
            const historyTable = document.getElementById('historyTable');
            const historyCount = document.getElementById('historyCount');
            
            historyCount.textContent = data.totalCount;

            if (data.returnedCount === 0) {
                historyTable.innerHTML = `
                    <tr>
                        <td colspan="5" class="text-center text-muted py-4">
                            <i class="fas fa-database"></i> No history yet
                        </td>
                    </tr>
                `;
                return;
            }

            // Build history table
            historyTable.innerHTML = data.data.map(record => `
                <tr>
                    <td>${record.vehicleId}</td>
                    <td>${record.speed} km/h</td>
                    <td>
                        <span class="badge bg-${getRiskLevelColor(record.riskLevel)}">
                            ${record.riskLevel}
                        </span>
                    </td>
                    <td>
                        <i class="fas ${record.alertTriggered ? 'fa-check-circle text-danger' : 'fa-times-circle text-success'}"></i>
                    </td>
                    <td><small>${new Date(record.timestamp).toLocaleString()}</small></td>
                </tr>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading history:', error);
    }
}

// =========================
// UTILITY FUNCTIONS
// =========================

/**
 * Get badge color based on risk level
 */
function getRiskLevelColor(riskLevel) {
    switch(riskLevel) {
        case 'Safe':
            return 'success';
        case 'Moderate':
            return 'warning';
        case 'High':
            return 'danger';
        default:
            return 'secondary';
    }
}

/**
 * Show alert notification
 */
function showAlert(message, type = 'info') {
    // Create temporary alert element
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alertDiv);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

/**
 * Check server health status
 */
async function checkServerHealth() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/health`);
        if (response.ok) {
            console.log('✅ Server is healthy');
            document.getElementById('serverStatus').textContent = 'Connected';
            document.getElementById('serverStatus').className = 'text-success';
        }
    } catch (error) {
        console.warn('⚠️ Server connection issues:', error.message);
        document.getElementById('serverStatus').textContent = 'Disconnected';
        document.getElementById('serverStatus').className = 'text-danger';
    }
}

// =========================
// KEYBOARD SHORTCUTS
// =========================

/**
 * Keyboard shortcuts for testing
 */
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey) {
        switch(e.key.toLowerCase()) {
            case 's':
                e.preventDefault();
                sendSpeedData();
                break;
            case 'r':
                e.preventDefault();
                loadStatistics();
                loadAlerts();
                loadHistory();
                break;
        }
    }
});

console.log('%c🚨 AI Road Accident Prevention System', 'color: red; font-size: 16px; font-weight: bold;');
console.log('%cWebsite: http://localhost:5000', 'color: blue; font-size: 12px;');
console.log('%cKeyboard Shortcuts: Ctrl+S (Send Data), Ctrl+R (Refresh)', 'color: green; font-size: 12px;');
