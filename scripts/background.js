// Background service worker for handling API calls

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzeScreenshot') {
    analyzeWithClaude(request.screenshot, request.tabUrl, request.tabTitle)
      .then(result => sendResponse({ success: true, result }))
      .catch(error => sendResponse({ error: error.message }));
    return true; // Keep the message channel open for async response
  }
});

async function analyzeWithClaude(screenshotDataUrl, tabUrl, tabTitle) {
  // Get API key from storage
  const { apiKey } = await chrome.storage.local.get(['apiKey']);
  
  if (!apiKey) {
    throw new Error('API key not found');
  }
  
  // Convert data URL to base64 (remove the data:image/png;base64, prefix)
  const base64Image = screenshotDataUrl.split(',')[1];
  
  // Prepare the prompt for Tableau dashboard analysis
  const prompt = `You are an expert data analyst. Analyze this dashboard and explain:

1. **What This Shows**: What's the main story or business question this dashboard answers?

2. **Key Insights**: What are the most important insights visible in the data? What patterns, trends, or anomalies stand out?

3. **Metrics & Context**: What metrics are being tracked and what do they tell us about the business?

4. **Deeper Analysis**: What additional questions or drill-downs would reveal more valuable insights?

Be concise and focus on the data story, not just describing the visuals.

Dashboard: ${tabTitle}`;

  // Make API call to Claude
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: 'image/png',
                data: base64Image
              }
            },
            {
              type: 'text',
              text: prompt
            }
          ]
        }
      ]
    })
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`API error: ${errorData.error?.message || response.statusText}`);
  }
  
  const data = await response.json();
  
  // Store the analysis result
  const analysis = {
    content: data.content[0].text,
    timestamp: new Date().toISOString(),
    tabUrl,
    tabTitle,
    screenshot: screenshotDataUrl
  };
  
  // Save to storage (keep last 10 analyses)
  const { analyses = [] } = await chrome.storage.local.get(['analyses']);
  analyses.unshift(analysis);
  if (analyses.length > 10) {
    analyses.pop();
  }
  await chrome.storage.local.set({ analyses, currentAnalysis: analysis });
  
  return analysis;
}

// Handle side panel opening
chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: false })
  .catch((error) => console.error(error));
