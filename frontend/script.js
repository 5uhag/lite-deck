// Config state
let config = null;
let isActive = true;

// DOM Elements
const buttonGrid = document.getElementById('buttonGrid');
const toggleSwitch = document.getElementById('toggleSwitch');
const statusText = document.getElementById('statusText');
const toggleContainer = document.querySelector('.toggle-container');

// Load configuration on page load
async function loadConfig() {
    try {
        const response = await fetch('/static/config.json');
        if (!response.ok) throw new Error('Failed to load config');
        config = await response.json();
        renderButtons();
        console.log('✅ Configuration loaded successfully');
    } catch (error) {
        console.error('❌ Error loading config:', error);
        buttonGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #ff4444;">Failed to load button configuration</p>';
    }
}

// Render buttons from config
function renderButtons() {
    if (!config || !config.buttons) {
        console.error('No buttons in config');
        return;
    }

    buttonGrid.innerHTML = '';

    config.buttons.forEach((button) => {
        const buttonElement = document.createElement('button');
        buttonElement.className = 'deck-button glass-card';
        buttonElement.id = `btn-${button.id}`;
        buttonElement.setAttribute('data-key', button.key);

        // Icon (emoji or image)
        const icon = document.createElement('div');
        icon.className = 'deck-button-icon';

        if (button.icon.startsWith('/') || button.icon.startsWith('http')) {
            // It's an image path
            const img = document.createElement('img');
            img.src = button.icon;
            img.alt = button.label;
            img.style.width = '24px';
            img.style.height = '24px';
            icon.appendChild(img);
        } else {
            // It's an emoji or text
            icon.textContent = button.icon;
        }

        // Label
        const label = document.createElement('div');
        label.className = 'deck-button-label';
        label.textContent = button.label;

        buttonElement.appendChild(icon);
        buttonElement.appendChild(label);

        // Add click handler
        buttonElement.addEventListener('click', () => handleButtonClick(button.key, buttonElement));

        buttonGrid.appendChild(buttonElement);
    });

    console.log(`✅ Rendered ${config.buttons.length} buttons`);
}

// Handle button click
async function handleButtonClick(key, buttonElement) {
    if (!isActive) {
        showFeedback('❌ Deck is inactive', 'error');
        return;
    }

    try {
        // Visual feedback
        buttonElement.style.transform = 'scale(0.9)';
        setTimeout(() => {
            buttonElement.style.transform = '';
        }, 150);

        // Send key press to backend
        const response = await fetch(`/press/${key}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        const data = await response.json();

        if (response.ok) {
            console.log(`✅ Key pressed: ${key}`);
            showFeedback(`Pressed ${key}`, 'success');
        } else {
            throw new Error(data.detail || 'Failed to press key');
        }
    } catch (error) {
        console.error('❌ Error:', error);
        showFeedback(`Error: ${error.message}`, 'error');
    }
}

// Handle toggle switch
toggleSwitch.addEventListener('change', async (e) => {
    try {
        const response = await fetch('/toggle', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        const data = await response.json();

        if (response.ok) {
            isActive = data.active;
            updateUIState(isActive);
            console.log(`✅ Toggle state: ${isActive ? 'Active' : 'Inactive'}`);
        } else {
            throw new Error('Failed to toggle');
        }
    } catch (error) {
        console.error('❌ Error toggling:', error);
        // Revert checkbox state on error
        e.target.checked = !e.target.checked;
    }
});

// Update UI based on active state
function updateUIState(active) {
    const buttons = document.querySelectorAll('.deck-button');

    if (active) {
        statusText.textContent = 'Active';
        statusText.classList.remove('inactive');
        toggleContainer.classList.add('active');
        buttons.forEach(btn => btn.classList.remove('disabled'));
    } else {
        statusText.textContent = 'Inactive';
        statusText.classList.add('inactive');
        toggleContainer.classList.remove('active');
        buttons.forEach(btn => btn.classList.add('disabled'));
    }
}

// Show temporary feedback message
function showFeedback(message, type = 'info') {
    // Create feedback element
    const feedback = document.createElement('div');
    feedback.style.position = 'fixed';
    feedback.style.top = '20px';
    feedback.style.left = '50%';
    feedback.style.transform = 'translateX(-50%)';
    feedback.style.padding = '12px 24px';
    feedback.style.borderRadius = '8px';
    feedback.style.background = type === 'error' ? '#ff4444' : '#00ff88';
    feedback.style.color = type === 'error' ? '#fff' : '#000';
    feedback.style.fontWeight = '600';
    feedback.style.fontSize = '14px';
    feedback.style.zIndex = '9999';
    feedback.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
    feedback.textContent = message;

    document.body.appendChild(feedback);

    // Remove after 2 seconds
    setTimeout(() => {
        feedback.style.opacity = '0';
        feedback.style.transition = 'opacity 0.3s';
        setTimeout(() => feedback.remove(), 300);
    }, 2000);
}

// Check server status periodically
async function checkStatus() {
    try {
        const response = await fetch('/status');
        const data = await response.json();

        if (data.active !== isActive) {
            isActive = data.active;
            toggleSwitch.checked = isActive;
            updateUIState(isActive);
        }
    } catch (error) {
        console.error('Error checking status:', error);
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎮 Lite-Deck Initialized');
    loadConfig();

    // Check status every 5 seconds
    setInterval(checkStatus, 5000);
});
