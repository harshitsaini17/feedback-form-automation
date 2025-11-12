# Academic Feedback Form Auto-Filler

A JavaScript automation script that automatically fills and submits feedback forms for institutional ERP systems. The script uses dynamic form detection, OCR for CAPTCHA recognition, and intelligent randomization to provide natural-looking responses.

## 🌟 Features

- **✅ Fully Dynamic** - Automatically detects all radio button groups regardless of form structure (Lecture, Tutorial, Practical, Lab)
- **🎲 Smart Randomization** - Randomly selects from the last 2 options (most positive responses like "Agree" and "Strongly Agree")
- **🤖 OCR-Powered CAPTCHA** - Automatically detects and fills CAPTCHA using Tesseract.js with image preprocessing
- **📝 Varied Comments** - Randomly selects from 8 different comment templates for natural responses
- **🔄 Auto-Submit** - Automatically clicks "Final Submit" button after filling
- **📊 Detailed Logging** - Real-time console output showing progress and selections
- **⚡ Batch Processing** - Processes all pending forms in one run with configurable delays

## 🚀 How It Works

1. **Form Detection**: Scans the feedback table and identifies all courses with "Edit" buttons
2. **Modal Loading**: Clicks each Edit button and waits for the feedback modal to load
3. **Dynamic Filling**: Automatically detects all radio button groups and fills them randomly from the last 2 options
4. **Comment Generation**: Adds a randomly selected comment to make responses look natural
5. **CAPTCHA Processing**: Uses OCR with image preprocessing to detect and fill CAPTCHA automatically
6. **Submission**: Clicks "Final Submit" button and waits before processing the next form

## 📋 Usage Instructions

### Step 1: Navigate to Feedback Page
1. Log in to your institution's ERP system
2. Navigate to the Feedback/Course Evaluation section
3. Make sure you're on the page showing the table of courses

### Step 2: Run the Script
1. Open Browser Console:
   - **Chrome/Edge**: Press `F12` or `Ctrl+Shift+J` (Windows) / `Cmd+Option+J` (Mac)
   - **Firefox**: Press `F12` or `Ctrl+Shift+K` (Windows) / `Cmd+Option+K` (Mac)
2. Copy the entire script and paste it into the console
3. Press `Enter` to run

### Step 3: Monitor Progress
- The script will display detailed logs showing:
  - Number of courses found
  - Current course being processed
  - Radio buttons filled
  - CAPTCHA detection results
  - Submission status

### Step 4: Verification
- Green highlighted CAPTCHA = Successfully detected (verify anyway)
- Red highlighted CAPTCHA = Failed detection (manual entry needed)
- Check your feedback dashboard to confirm submissions

## ⚙️ Configuration Options

You can customize the script behavior by modifying the `CONFIG` object at the top:

```javascript
const CONFIG = {
    autoSubmit: true,          // Set to false to manually submit each form
    delayBetweenForms: 3000,   // Milliseconds to wait between forms (3 seconds)
    waitAfterSubmit: 2000,     // Milliseconds to wait after submission (2 seconds)
    selectFromLast: 2,         // Select randomly from last N options (2 = Agree/Strongly Agree)
};
```

### Configuration Examples:

**More Conservative Responses:**
```javascript
selectFromLast: 3,  // Includes "Neutral", "Agree", "Strongly Agree"
```

**Manual Submission (if auto-submit fails):**
```javascript
autoSubmit: false,  // You'll need to click Submit button manually for each form
```

**Slower Processing (to avoid rate limiting):**
```javascript
delayBetweenForms: 5000,  // 5 seconds between forms
```

## 🔧 Troubleshooting

### ❌ CAPTCHA Detection Failed

**Problem**: Some forms show red-highlighted CAPTCHA or fail to submit.

**Solution**: 
- **Simply rerun the script!** Each time you rerun, a NEW CAPTCHA image is generated
- New CAPTCHAs may be clearer or simpler, making them easier for OCR to detect
- The script will automatically skip already-submitted forms and only process pending ones
- You can run the script multiple times until all forms are successfully submitted

**Why this works:**
- CAPTCHA images vary in clarity and complexity
- OCR success rate improves with clearer images
- Each page reload/form reload generates a fresh CAPTCHA
- The script is smart enough to only process forms with "Edit" status

### ❌ "No courses found" Error

**Problem**: Script displays "No courses found"

**Solution**:
- Verify you're on the correct page (should show a table with courses and Edit buttons)
- Make sure you're logged into the ERP system
- Refresh the page and try again

### ❌ Modal Not Loading

**Problem**: Script says "Form did not load" for some courses

**Solution**:
- Check your internet connection
- Try reducing `delayBetweenForms` if it's too fast
- Increase timeout by modifying `waitForModal(timeout = 15000)` to a higher value

### ❌ Form Structure Mismatch

**Problem**: Some radio buttons not being filled

**Solution**:
- The script is fully dynamic and should adapt to any form structure
- Check console logs to see which groups were detected
- Forms with unique structures will still be processed correctly

## 📊 Expected Output

```
🚀 Academic Feedback Form Auto-Filler (DYNAMIC)

======================================================================
Auto-Submit: ✅ ENABLED
Selection: ✅ Random from LAST 2 options
Mode: ✅ DYNAMIC (adapts to any form structure)
======================================================================

Found 9 courses to process

======================================================================
📋 Course 1/9
======================================================================
  👆 Opening form...
  ⏳ Waiting for modal to load...
  ✓ Found 196 radio buttons
  ✓ Form ready!
  📝 Dynamically detecting and filling all radio button groups...

  Found 35 radio button groups
  ✓ 1. option_L_1: Strongly Agree
  ✓ 2. option_L_2: Agree
  ...
  
  ✅ Filled 35/35 questions
  ✓ Filled 1 comment field(s)

  🔐 Processing CAPTCHA...
  🔍 Processing CAPTCHA...
  📷 OCR result: abc123
  ✓ CAPTCHA: "abc123"

  🚀 Submitting form...
  ✅ Form submitted successfully!

  ✅ Course 1/9 complete!

  ⏸️  Waiting 3s before next form...
```

## ⚠️ Important Notes

### Academic Integrity
- This script is for **automation convenience only**
- You should provide **honest and thoughtful feedback** about your courses
- The random selection is designed to give generally positive responses
- Modify the configuration to match your actual opinions

### CAPTCHA Success Rate
- OCR accuracy: ~70-80% depending on CAPTCHA clarity
- Failed CAPTCHAs can be resolved by **simply rerunning the script**
- Green highlighting = High confidence (still verify!)
- Red highlighting = Manual entry needed

### Form Variations
- The script handles **ALL form types**: Lecture, Tutorial, Practical, Lab
- Dynamically adapts to different question counts and structures
- No hardcoded question names - works universally

### Rate Limiting
- Default 3-second delay between forms prevents server overload
- Increase if you experience connection issues
- The script processes forms sequentially, not in parallel

## 🔄 Rerunning the Script

**If some forms failed to submit:**

1. **Simply rerun the script** - It will only process forms with "Edit" status
2. **New CAPTCHA** - Each rerun generates fresh CAPTCHAs that may be easier to detect
3. **No duplicate submissions** - Already submitted forms are automatically skipped
4. **Multiple attempts** - You can run the script as many times as needed

**Pro Tip**: If 2-3 forms consistently fail CAPTCHA, try:
- Closing and reopening the browser console
- Refreshing the feedback page before running
- Running the script at different times (server load may affect CAPTCHA generation)

## 📝 Script Modifications

### Change Comment Text
Modify the `comments` array to use your own feedback:
```javascript
const comments = [
    'Your custom comment 1',
    'Your custom comment 2',
    // Add more variations...
];
```

### Disable Auto-Submit
```javascript
autoSubmit: false,  // You'll submit manually
```

### Select from Different Options
```javascript
selectFromLast: 1,  // Only select highest option (Strongly Agree)
selectFromLast: 3,  // Include Neutral, Agree, Strongly Agree
```

## 🛡️ Privacy & Security

- Script runs **entirely in your browser** - no data is sent externally
- Uses Tesseract.js CDN for OCR (loaded from cdn.jsdelivr.net)
- Your login credentials and session remain secure
- Script does not store any data locally or remotely

## 🐛 Known Limitations

1. **CAPTCHA OCR**: Not 100% accurate (70-80% success rate)
2. **Network dependent**: Slow connections may cause timeouts
3. **Browser compatibility**: Tested on Chrome/Edge/Firefox latest versions
4. **Rate limiting**: Processing too many forms rapidly may trigger server protection

## 📄 License & Disclaimer

This script is provided "as is" for educational and convenience purposes. Users are responsible for:
- Providing honest and accurate feedback
- Following institutional policies
- Using the script responsibly
- Verifying all submissions

**Use at your own discretion.**

***

**Version**: 1.0  
**Last Updated**: November 2025  
**Compatibility**: ERP-based Feedback Systems with Bootstrap Modal Forms

Happy automating! 🚀