# Troubleshooting Guide

## Common Issues & Solutions

### Extension Won't Load

**Problem**: Extension doesn't appear after loading
**Solutions**:
1. ✓ Check you're using Chrome, Edge, or Brave (not Firefox or Safari)
2. ✓ Verify "Developer mode" is enabled in `chrome://extensions/`
3. ✓ Click "Reload" button on the extension card
4. ✓ Check browser console (F12) for JavaScript errors

**Problem**: Extension icon doesn't show in toolbar
**Solutions**:
1. ✓ Click the puzzle piece icon in Chrome toolbar
2. ✓ Pin the "Tableau Insight Assistant" extension
3. ✓ Reload the extension in `chrome://extensions/`

---

### API Key Issues

**Problem**: "API key not found" error
**Solutions**:
1. ✓ Make sure you pasted the key in the popup
2. ✓ Key should start with `sk-ant-`
3. ✓ Try re-pasting and clicking outside the input field
4. ✓ Check chrome.storage permissions are granted

**Problem**: "Invalid API key" error
**Solutions**:
1. ✓ Verify key is active in Anthropic console
2. ✓ Check for extra spaces or characters when pasting
3. ✓ Generate a new key at https://console.anthropic.com/
4. ✓ Ensure your Anthropic account has credits

**Problem**: API calls failing randomly
**Solutions**:
1. ✓ Check internet connection
2. ✓ Verify Anthropic API status: https://status.anthropic.com/
3. ✓ Check your API rate limits and usage
4. ✓ Try again in a few seconds (may be temporary)

---

### Screenshot Issues

**Problem**: Screenshot is completely black/blank
**Solutions**:
1. ✓ Some sites block screenshots - try a different dashboard
2. ✓ Ensure dashboard is fully loaded before capturing
3. ✓ Try refreshing the page first
4. ✓ Check if hardware acceleration is causing issues (chrome://settings/system)

**Problem**: Screenshot only captures part of dashboard
**Solutions**:
1. ✓ This is expected - extension captures visible viewport only
2. ✓ Zoom out to capture more content
3. ✓ Scroll to ensure key elements are visible
4. ✓ Consider making browser window larger

**Problem**: Screenshot quality is poor
**Solutions**:
1. ✓ Increase browser window size
2. ✓ Zoom dashboard to appropriate level (100% usually best)
3. ✓ Ensure good contrast and visibility
4. ✓ Avoid capturing during loading/rendering

---

### Analysis Issues

**Problem**: Analysis takes too long (>30 seconds)
**Solutions**:
1. ✓ Check internet speed
2. ✓ Large/complex images take longer
3. ✓ Anthropic API may be experiencing high load
4. ✓ Try again with a smaller browser window

**Problem**: Analysis is generic or not helpful
**Solutions**:
1. ✓ Ensure dashboard is clearly visible in screenshot
2. ✓ Capture the most important part of dashboard
3. ✓ Avoid capturing during loading states
4. ✓ Try capturing with better context (more visible elements)

**Problem**: Analysis doesn't match what I see
**Solutions**:
1. ✓ Remember AI analyzes the screenshot, not live dashboard
2. ✓ Interactive elements won't be visible in static image
3. ✓ Try capturing with more context visible
4. ✓ Claude may infer based on patterns it knows

---

### Side Panel Issues

**Problem**: Side panel won't open
**Solutions**:
1. ✓ Chrome Side Panel API requires Chrome 114+
2. ✓ Try clicking "Open Insights Panel" button manually
3. ✓ Check for JavaScript errors in console (F12)
4. ✓ Reload extension and try again

**Problem**: Side panel is empty
**Solutions**:
1. ✓ Wait for analysis to complete first
2. ✓ Check browser console for errors
3. ✓ Try clicking "Open Insights Panel" again
4. ✓ Reload extension and analyze again

**Problem**: Can't scroll in side panel
**Solutions**:
1. ✓ Click inside the panel to focus it
2. ✓ Try resizing the panel
3. ✓ Check if content is rendering (inspect element)

---

### Performance Issues

**Problem**: Browser slows down with extension enabled
**Solutions**:
1. ✓ Extension only processes when you click analyze
2. ✓ Clear old analyses from storage (limit is 10)
3. ✓ Check for memory leaks (browser task manager)
4. ✓ Disable extension when not in use

**Problem**: API costs are higher than expected
**Solutions**:
1. ✓ Each analysis costs $0.03-0.08
2. ✓ Avoid analyzing the same dashboard repeatedly
3. ✓ Use history feature to re-read past analyses
4. ✓ Consider zooming out to capture more in one shot

---

## Error Messages

### "Failed to capture screenshot"
- **Cause**: Browser permission issue or security policy
- **Fix**: Check permissions in `chrome://extensions/` → grant "activeTab"

### "API error: rate_limit_error"
- **Cause**: Too many requests in short time
- **Fix**: Wait 1 minute and try again, check your API limits

### "API error: insufficient_quota"
- **Cause**: No credits in Anthropic account
- **Fix**: Add credits at https://console.anthropic.com/settings/billing

### "Network error"
- **Cause**: No internet or API unavailable
- **Fix**: Check connection, verify https://api.anthropic.com is accessible

### "Storage error"
- **Cause**: Chrome storage quota exceeded
- **Fix**: Clear old analyses or extension data

---

## Debug Mode

To enable detailed logging:

1. Open `chrome://extensions/`
2. Click "background page" link under extension
3. Check Console tab for detailed logs
4. Look for errors or warnings
5. Include these logs when reporting issues

---

## Still Having Issues?

### Check These:

1. **Browser Version**: Chrome 114+ required for side panel
2. **Extension Version**: Check you have latest files
3. **Console Errors**: Look for JavaScript errors (F12)
4. **Network Tab**: Check API requests are being made
5. **Storage**: Verify data is being saved (Application tab → Local Storage)

### Get Help:

- Check Anthropic API docs: https://docs.anthropic.com/
- Verify API status: https://status.anthropic.com/
- Review browser console errors
- Try with a different Tableau dashboard
- Test with Tableau Public examples first

---

## Testing Checklist

Before reporting issues, try:

- [ ] Tested on Tableau Public dashboard
- [ ] Verified API key is correct and active
- [ ] Checked internet connection
- [ ] Reloaded extension
- [ ] Restarted browser
- [ ] Checked browser console for errors
- [ ] Tried different dashboard
- [ ] Verified Chrome version 114+

---

## Known Limitations

These are expected behaviors, not bugs:

✓ Can only analyze visible viewport (not entire dashboard)  
✓ Cannot interact with live filters or parameters  
✓ May not identify all custom calculations  
✓ Works best with clearly visible dashboards  
✓ Requires internet connection  
✓ Costs ~$0.03-0.08 per analysis  
✓ History limited to 10 analyses  
✓ Some websites block screenshots  

---

## Tips for Best Results

1. **Before Capturing**:
   - Ensure dashboard is fully loaded
   - Zoom to 100% for best clarity
   - Position key elements in viewport
   - Avoid capturing during transitions

2. **For Better Analysis**:
   - Capture dashboards with clear titles
   - Include visible legends and labels
   - Show enough context for AI to understand
   - Use descriptive page titles

3. **For Demo Prep**:
   - Analyze ahead of time (not during calls)
   - Export key insights for reference
   - Use history feature for quick access
   - Combine with manual notes

---

**Still stuck?** Check the README.md for more detailed documentation.
