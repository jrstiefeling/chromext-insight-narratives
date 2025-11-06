# Tableau Insight Assistant

A Chrome extension that brings AI-powered analysis to Tableau dashboards. Point it at any dashboard, and it provides instant insights on design, metrics, technical implementation, and pre-sales talking points—helping you prepare for demos, understand customer dashboards, or simply learn better Tableau practices.

Built with Claude's vision capabilities to analyze what's on screen and provide actionable feedback for sales engineers, consultants, and analytics professionals.

---

# Installation Checklist

## ✅ Pre-Installation

- [ ] Chrome browser (version 114+) installed
- [ ] Anthropic account created at https://console.anthropic.com/
- [ ] API key generated and copied
- [ ] Extension files downloaded/extracted

## ✅ Installation Steps

### 1. Enable Developer Mode
- [ ] Open Chrome
- [ ] Navigate to `chrome://extensions/`
- [ ] Toggle "Developer mode" ON (top-right corner)

### 2. Load Extension
- [ ] Click "Load unpacked" button
- [ ] Navigate to and select the `tableau-insight-extension` folder
- [ ] Verify extension appears in the list
- [ ] Check for any error messages

### 3. Pin Extension
- [ ] Click the puzzle piece icon (🧩) in Chrome toolbar
- [ ] Find "Tableau Insight Assistant"
- [ ] Click the pin icon to keep it visible

### 4. Configure API Key
- [ ] Click the extension icon (📊) in toolbar
- [ ] Paste your Anthropic API key in the input field
- [ ] Verify it saves (you should see "API key saved")

## ✅ Test Installation

### Basic Test
- [ ] Navigate to https://public.tableau.com/
- [ ] Open any dashboard
- [ ] Click the extension icon
- [ ] Click "Analyze Current Dashboard"
- [ ] Wait for analysis to complete (~5-10 seconds)
- [ ] Side panel opens with insights

### Feature Test
- [ ] Analysis displays properly
- [ ] Screenshot preview is visible
- [ ] Copy to clipboard works
- [ ] Export to markdown works
- [ ] History section appears (after 2nd analysis)

## ✅ Verify Functionality

### Permissions Check
- [ ] Extension has "activeTab" permission
- [ ] Extension has "storage" permission
- [ ] Extension has "sidePanel" permission
- [ ] All icons display correctly

### API Check
- [ ] API key is saved and persists
- [ ] API calls succeed (no error messages)
- [ ] Analysis results are detailed and relevant
- [ ] Cost is approximately $0.03-0.08 per analysis

## ✅ Common First-Time Issues

If something doesn't work:

### Extension Won't Load
- Verify Developer Mode is ON
- Check you selected the correct folder
- Look for errors in extension card
- Try removing and re-adding

### API Key Issues
- Ensure key starts with `sk-ant-`
- Check for extra spaces
- Verify key is active in Anthropic console
- Try generating a new key

### No Analysis Results
- Check internet connection
- Verify API key has credits
- Look at browser console (F12) for errors
- Try a different dashboard

## ✅ Success Indicators

You'll know it's working when:
- ✓ Extension icon appears in toolbar
- ✓ Popup opens when clicked
- ✓ Screenshot capture succeeds
- ✓ Analysis completes in ~5-10 seconds
- ✓ Side panel displays formatted insights
- ✓ Export and copy functions work

## 🎉 You're Ready!

Once all items are checked, you're ready to:
- Analyze Tableau dashboards
- Prepare for demos
- Get technical insights
- Export and share analyses

---

## Quick Reference

**Extension Popup**: Click icon → Analyze
**Side Panel**: Auto-opens after analysis
**History**: Bottom of side panel
**Export**: Click 💾 Export button
**Copy**: Click 📋 Copy button

---

## Next Steps

1. **Test on Sample Dashboard**
   - Visit Tableau Public
   - Find an interesting viz
   - Analyze it
   - Review the insights

2. **Try on Work Dashboard**
   - Navigate to your Tableau Server/Cloud
   - Analyze a customer dashboard
   - Review technical details
   - Prepare demo talking points

3. **Explore Features**
   - Try multiple analyses to see history
   - Export an analysis as markdown
   - Copy insights to share with team
   - View architecture diagram

4. **Read Documentation**
   - Check README.md for detailed info
   - Review TROUBLESHOOTING.md if needed
   - Open ARCHITECTURE.html for visual overview

---

## Support Resources

- **Quick Start**: QUICKSTART.md
- **Full Documentation**: README.md
- **Troubleshooting**: TROUBLESHOOTING.md
- **Architecture**: ARCHITECTURE.html
- **Anthropic Docs**: https://docs.anthropic.com/
- **API Console**: https://console.anthropic.com/

---

**Installation Date**: _______________
**API Key Created**: _______________
**First Successful Analysis**: _______________

---

Keep this checklist handy for reference or when helping others install!
