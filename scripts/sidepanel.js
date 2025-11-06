const contentDiv = document.getElementById('content');

// Listen for storage changes to update in real-time
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (changes.currentAnalysis || changes.analyses) {
    loadAnalysis();
  }
});

// Load analysis on page load
loadAnalysis();

async function loadAnalysis() {
  const { currentAnalysis, analyses = [] } = await chrome.storage.local.get([
    'currentAnalysis',
    'analyses'
  ]);
  
  if (!currentAnalysis) {
    showEmptyState();
    return;
  }
  
  renderAnalysis(currentAnalysis, analyses);
}

function showEmptyState() {
  contentDiv.innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">🎯</div>
      <h2>No Analysis Yet</h2>
      <p>Click "Analyze Current Dashboard" in the extension popup to get AI-powered insights about your Tableau dashboard.</p>
    </div>
  `;
}

function renderAnalysis(analysis, allAnalyses) {
  const timeAgo = getTimeAgo(analysis.timestamp);
  
  // Convert markdown-style formatting to HTML
  const formattedContent = formatMarkdown(analysis.content);
  
  contentDiv.innerHTML = `
    <div class="analysis-card">
      <div class="analysis-meta">
        <h2 class="analysis-title" title="${escapeHtml(analysis.tabTitle)}">${escapeHtml(analysis.tabTitle)}</h2>
        <span class="analysis-time">${timeAgo}</span>
      </div>
      
      <div class="analysis-content">
        ${formattedContent}
      </div>
      
      ${analysis.screenshot ? `
        <img src="${analysis.screenshot}" class="screenshot-preview" alt="Dashboard screenshot" onclick="window.open('${analysis.screenshot}')">
      ` : ''}
      
      <div class="actions">
        <button class="btn btn-primary" onclick="copyToClipboard()">📋 Copy Analysis</button>
        <button class="btn" onclick="exportAnalysis()">💾 Export</button>
        <button class="btn" onclick="newAnalysis()">🔄 New Analysis</button>
      </div>
    </div>
    
    ${allAnalyses.length > 1 ? renderHistory(allAnalyses) : ''}
  `;
}

function renderHistory(analyses) {
  const historyItems = analyses.slice(1, 6).map((analysis, index) => {
    const timeAgo = getTimeAgo(analysis.timestamp);
    return `
      <div class="history-item" onclick="loadHistoricalAnalysis(${index + 1})">
        <div class="history-item-title">${escapeHtml(analysis.tabTitle)}</div>
        <div class="history-item-time">${timeAgo}</div>
      </div>
    `;
  }).join('');
  
  return `
    <div class="history-section">
      <h3 class="history-title">Recent Analyses</h3>
      ${historyItems}
    </div>
  `;
}

async function loadHistoricalAnalysis(index) {
  const { analyses } = await chrome.storage.local.get(['analyses']);
  if (analyses && analyses[index]) {
    await chrome.storage.local.set({ currentAnalysis: analyses[index] });
    loadAnalysis();
  }
}

async function copyToClipboard() {
  const { currentAnalysis } = await chrome.storage.local.get(['currentAnalysis']);
  if (currentAnalysis) {
    try {
      await navigator.clipboard.writeText(currentAnalysis.content);
      showToast('Analysis copied to clipboard!');
    } catch (error) {
      showToast('Failed to copy to clipboard', true);
    }
  }
}

async function exportAnalysis() {
  const { currentAnalysis } = await chrome.storage.local.get(['currentAnalysis']);
  if (currentAnalysis) {
    const blob = new Blob([
      `# Tableau Dashboard Analysis\n\n`,
      `**Dashboard:** ${currentAnalysis.tabTitle}\n`,
      `**URL:** ${currentAnalysis.tabUrl}\n`,
      `**Analyzed:** ${new Date(currentAnalysis.timestamp).toLocaleString()}\n\n`,
      `---\n\n`,
      currentAnalysis.content
    ], { type: 'text/markdown' });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tableau-analysis-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
    
    showToast('Analysis exported!');
  }
}

async function newAnalysis() {
  // Trigger new analysis via popup
  showToast('Opening popup to capture new analysis...');
  chrome.action.openPopup();
}

function formatMarkdown(text) {
  // Simple markdown-to-HTML conversion
  let html = text;
  
  // Headers
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
  
  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Lists (basic support)
  html = html.replace(/^\- (.*$)/gim, '<li>$1</li>');
  html = html.replace(/^\d+\. (.*$)/gim, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
  
  // Paragraphs
  html = html.split('\n\n').map(para => {
    if (para.trim() && !para.startsWith('<')) {
      return `<p>${para}</p>`;
    }
    return para;
  }).join('\n');
  
  return html;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function getTimeAgo(timestamp) {
  const now = new Date();
  const then = new Date(timestamp);
  const seconds = Math.floor((now - then) / 1000);
  
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

function showToast(message, isError = false) {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: ${isError ? '#d32f2f' : '#2e7d32'};
    color: white;
    padding: 12px 20px;
    border-radius: 4px;
    font-size: 14px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
