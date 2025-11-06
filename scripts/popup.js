// Get references to UI elements
const apiKeyInput = document.getElementById('apiKey');
const analyzeBtn = document.getElementById('analyzeBtn');
const openPanelBtn = document.getElementById('openPanelBtn');
const statusDiv = document.getElementById('status');

// Load saved API key
chrome.storage.local.get(['apiKey'], (result) => {
  if (result.apiKey) {
    apiKeyInput.value = result.apiKey;
  }
});

// Save API key when it changes
apiKeyInput.addEventListener('change', () => {
  const apiKey = apiKeyInput.value.trim();
  chrome.storage.local.set({ apiKey }, () => {
    showStatus('API key saved', 'success');
  });
});

// Analyze button click
analyzeBtn.addEventListener('click', async () => {
  const apiKey = apiKeyInput.value.trim();
  
  if (!apiKey) {
    showStatus('Please enter your API key', 'error');
    return;
  }
  
  // Save API key
  await chrome.storage.local.set({ apiKey });
  
  showStatus('Capturing dashboard...', '');
  analyzeBtn.disabled = true;
  
  try {
    // Get the active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Capture the visible tab
    const dataUrl = await chrome.tabs.captureVisibleTab(null, { format: 'png' });
    
    showStatus('Analyzing with Claude...', '');
    
    // Send to background script for API call
    chrome.runtime.sendMessage({
      action: 'analyzeScreenshot',
      screenshot: dataUrl,
      tabUrl: tab.url,
      tabTitle: tab.title
    }, (response) => {
      if (response.error) {
        showStatus(`Error: ${response.error}`, 'error');
      } else {
        showStatus('Analysis complete! Opening panel...', 'success');
        // Open the side panel
        chrome.sidePanel.open({ windowId: tab.windowId });
      }
      analyzeBtn.disabled = false;
    });
    
  } catch (error) {
    showStatus(`Error: ${error.message}`, 'error');
    analyzeBtn.disabled = false;
  }
});

// Open panel button
openPanelBtn.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.sidePanel.open({ windowId: tab.windowId });
});

function showStatus(message, type) {
  statusDiv.textContent = message;
  statusDiv.className = `status ${type}`;
}
