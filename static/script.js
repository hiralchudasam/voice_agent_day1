// Voice Agent Frontend JavaScript
console.log("🚀 Voice Agent Frontend Loaded!");

// Global variables
let isRecording = false;
let backendConnected = false;

// DOM Elements
const loadingDiv = document.getElementById('loading');
const statusMessage = document.getElementById('status-message');
const backendStatusIndicator = document.getElementById('backend-status');

// Utility Functions
function showLoading() {
    loadingDiv.style.display = 'block';
}

function hideLoading() {
    loadingDiv.style.display = 'none';
}

function updateStatus(message, isError = false) {
    statusMessage.innerHTML = message;
    statusMessage.style.color = isError ? '#ff6b6b' : '#fff';
}

function updateBackendStatus(connected) {
    backendConnected = connected;
    if (connected) {
        backendStatusIndicator.style.background = '#00ff88';
        backendStatusIndicator.style.animation = 'pulse 2s infinite';
    } else {
        backendStatusIndicator.style.background = '#ff6b6b';
        backendStatusIndicator.style.animation = 'none';
    }
}

// API Functions
async function makeApiCall(endpoint, method = 'GET', data = null) {
    try {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };
        
        if (data) {
            options.body = JSON.stringify(data);
        }
        
        const response = await fetch(endpoint, options);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API call failed:', error);
        throw error;
    }
}

// Voice Button Functions
async function testVoiceButton() {
    console.log("🎙️ Voice button clicked!");
    
    if (!isRecording) {
        startVoiceCapture();
    } else {
        stopVoiceCapture();
    }
}

function startVoiceCapture() {
    isRecording = true;
    showLoading();
    updateStatus("🎙️ Voice capture started! (Simulated for Day 1)");
    
    // Update button text
    const button = event.target;
    button.innerHTML = "🛑 Stop Recording";
    button.style.background = "linear-gradient(45deg, #ff4757, #c44569)";
    
    // Simulate recording process
    setTimeout(() => {
        hideLoading();
        updateStatus("✅ Voice capture simulation complete! Ready for real implementation.");
        
        // Send simulated data to backend
        sendVoiceData({
            action: "voice_test",
            duration: "3 seconds",
            status: "simulated"
        });
    }, 3000);
}

function stopVoiceCapture() {
    isRecording = false;
    hideLoading();
    
    // Reset button
    const button = event.target;
    button.innerHTML = "🎙️ Test Voice Button";
    button.style.background = "linear-gradient(45deg, #ff6b6b, #ee5a24)";
    
    updateStatus("🛑 Recording stopped!");
}

async function sendVoiceData(voiceData) {
    try {
        showLoading();
        updateStatus("📤 Sending voice data to backend...");
        
        const response = await makeApiCall('/api/voice/process', 'POST', voiceData);
        
        hideLoading();
        updateStatus(`✅ Backend Response: ${response.message}`);
        console.log("Voice data processed:", response);
        
    } catch (error) {
        hideLoading();
        updateStatus(`❌ Error sending voice data: ${error.message}`, true);
        console.error("Error:", error);
    }
}

// Backend Status Check
async function checkBackendStatus() {
    console.log("🔍 Checking backend status...");
    
    try {
        showLoading();
        updateStatus("🔍 Checking backend connection...");
        
        // Check health endpoint
        const healthResponse = await makeApiCall('/api/health');
        console.log("Health check:", healthResponse);
        
        // Check voice status endpoint
        const voiceResponse = await makeApiCall('/api/voice/status');
        console.log("Voice status:", voiceResponse);
        
        hideLoading();
        updateBackendStatus(true);
        
        let statusHtml = `
            <strong>✅ Backend Connected Successfully!</strong><br>
            <em>Health:</em> ${healthResponse.message}<br>
            <em>Voice Agent:</em> ${voiceResponse.voice_agent}<br>
            <em>Features:</em> ${voiceResponse.features.length} active features
        `;
        
        updateStatus(statusHtml);
        
    } catch (error) {
        hideLoading();
        updateBackendStatus(false);
        updateStatus(`❌ Backend Connection Failed: ${error.message}`, true);
        console.error("Backend check failed:", error);
    }
}

// Initialize the application
function initializeApp() {
    console.log("🏁 Initializing Voice Agent App...");
    
    // Check backend connection on load
    setTimeout(checkBackendStatus, 1000);
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        if (event.code === 'Space' && event.ctrlKey) {
            event.preventDefault();
            testVoiceButton();
        }
    });
    
    console.log("⚡ App initialized! Press Ctrl+Space for voice shortcut");
}

// Event Listeners
document.addEventListener('DOMContentLoaded', initializeApp);

// Error handling for uncaught errors
window.addEventListener('error', function(event) {
    console.error('JavaScript Error:', event.error);
    updateStatus(`❌ JavaScript Error: ${event.error.message}`, true);
});

// Export functions for debugging (if needed)
window.voiceAgent = {
    testVoiceButton,
    checkBackendStatus,
    makeApiCall,
    updateStatus
};
