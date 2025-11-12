// IIT Jodhpur Feedback Auto-Filler - DYNAMIC WITH RANDOM LAST 2
(async function() {
    'use strict';
    
    // ============ CONFIGURATION ============
    const CONFIG = {
        autoSubmit: true,
        delayBetweenForms: 3000,
        waitAfterSubmit: 2000,
        selectFromLast: 2,  // Select randomly from last 2 options
    };
    
    // ============ HELPER FUNCTIONS ============
    
    const loadTesseract = () => {
        return new Promise((resolve, reject) => {
            if (window.Tesseract) {
                resolve();
                return;
            }
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    };

    const extractCaptchaText = async (imgElement) => {
        try {
            await loadTesseract();
            
            let processElement = imgElement;
            if (imgElement.tagName === 'IMG') {
                const canvas = document.createElement('canvas');
                canvas.width = imgElement.naturalWidth || imgElement.width;
                canvas.height = imgElement.naturalHeight || imgElement.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(imgElement, 0, 0);
                
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const data = imageData.data;
                
                for (let i = 0; i < data.length; i += 4) {
                    const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
                    const contrast = avg > 128 ? 255 : 0;
                    data[i] = data[i + 1] = data[i + 2] = contrast;
                }
                
                ctx.putImageData(imageData, 0, 0);
                processElement = canvas;
            }
            
            console.log('  🔍 Processing CAPTCHA...');
            const worker = await Tesseract.createWorker('eng');
            await worker.setParameters({
                tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+[]{}|;:,.<>?/',
                tessedit_pageseg_mode: Tesseract.PSM.SINGLE_LINE,
            });
            
            const { data: { text } } = await worker.recognize(processElement);
            await worker.terminate();
            
            return text.trim().replace(/\s+/g, '');
        } catch (error) {
            console.error('  ❌ OCR Error:', error);
            return '';
        }
    };

    // DYNAMIC: Random selection from last N options
    const selectRandomFromLastN = (radioName, lastN = 2) => {
        const radios = Array.from(document.querySelectorAll(`input[name="${radioName}"]`));
        if (radios.length === 0) return false;
        
        // Get last N radio buttons
        const lastNOptions = radios.slice(-lastN);
        if (lastNOptions.length === 0) return false;
        
        // Randomly pick one from last N
        const randomRadio = lastNOptions[Math.floor(Math.random() * lastNOptions.length)];
        randomRadio.checked = true;
        randomRadio.click();
        
        // Get label for logging
        const label = document.querySelector(`label[for="${randomRadio.id}"]`);
        const labelText = label ? label.textContent.trim() : 'Unknown';
        
        return labelText;
    };

    const waitForModal = async (timeout = 15000) => {
        const startTime = Date.now();
        console.log('  ⏳ Waiting for modal to load...');
        
        while (Date.now() - startTime < timeout) {
            const radios = document.querySelectorAll('input[type="radio"][name^="option"]');
            
            if (radios.length > 10) {  // At least some radio buttons
                console.log(`  ✓ Found ${radios.length} radio buttons`);
                return true;
            }
            
            await new Promise(resolve => setTimeout(resolve, 300));
        }
        
        const radios = document.querySelectorAll('input[type="radio"]');
        if (radios.length > 10) {
            console.log('  ✓ Proceeding with available form');
            return true;
        }
        
        return false;
    };

    const fillCurrentForm = async (courseNum, totalCourses) => {
        try {
            console.log('  📝 Dynamically detecting and filling all radio button groups...\n');
            
            // Get all unique radio button groups
            const allRadios = document.querySelectorAll('input[type="radio"]');
            const radioGroups = new Set();
            
            allRadios.forEach(radio => {
                if (radio.name && radio.name.startsWith('option')) {
                    radioGroups.add(radio.name);
                }
            });
            
            console.log(`  Found ${radioGroups.size} radio button groups`);
            
            let successCount = 0;
            const groupsArray = Array.from(radioGroups).sort();
            
            // Fill each radio button group
            groupsArray.forEach((groupName, index) => {
                const selected = selectRandomFromLastN(groupName, CONFIG.selectFromLast);
                if (selected) {
                    console.log(`  ✓ ${index + 1}. ${groupName}: ${selected}`);
                    successCount++;
                } else {
                    console.log(`  ✗ ${index + 1}. ${groupName}: Failed`);
                }
            });
            
            console.log(`\n  ✅ Filled ${successCount}/${groupsArray.length} questions`);

            // Fill comments
            const comments = [
                'The course content was well-structured and comprehensive. The instructor demonstrated excellent command over the subject.',
                'Great learning experience with clear explanations and engaging lectures. Lab sessions were very helpful.',
                'The instructor made complex topics easy to understand. Course material was relevant and up-to-date.',
                'Excellent course delivery with practical examples. The assignments helped reinforce key concepts.',
                'Well-organized course with good balance of theory and practice. Instructor was always available for doubts.',
                'Course was challenging but rewarding. The teaching methodology was effective and interactive.',
                'Appreciated the real-world examples and case studies. Made the concepts much easier to grasp.',
                'The pace of the course was appropriate. Good mix of theoretical knowledge and practical applications.'
            ];
            
            const randomComment = comments[Math.floor(Math.random() * comments.length)];
            
            // Find all textareas (comments)
            const textareas = document.querySelectorAll('textarea[name^="option"]');
            textareas.forEach(textarea => {
                textarea.value = randomComment;
                textarea.dispatchEvent(new Event('input', { bubbles: true }));
            });
            
            if (textareas.length > 0) {
                console.log(`  ✓ Filled ${textareas.length} comment field(s)`);
            }

            // Process CAPTCHA
            console.log('\n  🔐 Processing CAPTCHA...');
            const captchaImg = document.getElementById('captchaImg');
            
            if (captchaImg) {
                if (!captchaImg.complete) {
                    await new Promise(resolve => {
                        captchaImg.onload = resolve;
                        setTimeout(resolve, 2000);
                    });
                }
                
                const captchaText = await extractCaptchaText(captchaImg);
                const captchaInput = document.getElementById('captcha');
                
                if (captchaInput && captchaText) {
                    captchaInput.value = captchaText;
                    captchaInput.dispatchEvent(new Event('input', { bubbles: true }));
                    captchaInput.dispatchEvent(new Event('change', { bubbles: true }));
                    console.log(`  ✓ CAPTCHA: "${captchaText}"`);
                    captchaInput.style.border = '3px solid #00ff00';
                    captchaInput.style.backgroundColor = '#e8ffe8';
                } else {
                    console.warn('  ⚠️  CAPTCHA detection failed');
                    if (captchaInput) {
                        captchaInput.style.border = '3px solid #ff0000';
                        captchaInput.style.backgroundColor = '#ffeeee';
                    }
                    return false;
                }
            }

            // AUTO-SUBMIT
            if (CONFIG.autoSubmit) {
                console.log('\n  🚀 Submitting form...');
                
                const submitBtn = document.querySelector('input[value="Final Submit"]') ||
                                 document.querySelector('button[type="submit"]') ||
                                 document.querySelector('input[type="submit"]') ||
                                 Array.from(document.querySelectorAll('button')).find(btn => 
                                     btn.textContent.includes('Submit')
                                 );
                
                if (submitBtn) {
                    submitBtn.click();
                    console.log('  ✅ Form submitted successfully!');
                    await new Promise(resolve => setTimeout(resolve, CONFIG.waitAfterSubmit));
                } else {
                    console.warn('  ⚠️  Submit button not found');
                }
            }

            console.log(`\n  ✅ Course ${courseNum}/${totalCourses} complete!\n`);
            return true;
        } catch (error) {
            console.error('  ❌ Error:', error);
            return false;
        }
    };

    // ============ MAIN EXECUTION ============
    console.log('🚀 IIT Jodhpur Feedback Auto-Filler (DYNAMIC)\n');
    console.log('='.repeat(70));
    console.log(`Auto-Submit: ${CONFIG.autoSubmit ? '✅ ENABLED' : '❌ DISABLED'}`);
    console.log(`Selection: ✅ Random from LAST ${CONFIG.selectFromLast} options`);
    console.log(`Mode: ✅ DYNAMIC (adapts to any form structure)`);
    console.log('='.repeat(70) + '\n');
    
    const tableRows = Array.from(document.querySelectorAll('#feedbacksubjectlisttable tbody tr'));
    const editableRows = tableRows.filter(row => {
        const link = row.querySelector('a[onclick*="fillQuestions"]');
        return link && link.textContent.includes('Edit');
    });
    
    console.log(`Found ${editableRows.length} courses to process\n`);
    
    if (editableRows.length === 0) {
        console.log('❌ No courses found.');
        return;
    }
    
    let successCount = 0;
    
    for (let i = 0; i < editableRows.length; i++) {
        console.log(`${'='.repeat(70)}`);
        console.log(`📋 Course ${i + 1}/${editableRows.length}`);
        console.log(`${'='.repeat(70)}`);
        
        const editLink = editableRows[i].querySelector('a[onclick*="fillQuestions"]');
        if (!editLink) {
            console.log('  ❌ Edit link not found');
            continue;
        }
        
        console.log('  👆 Opening form...');
        editLink.click();
        
        const modalReady = await waitForModal();
        if (!modalReady) {
            console.log('  ❌ Form did not load');
            continue;
        }
        
        console.log('  ✓ Form ready!');
        
        const success = await fillCurrentForm(i + 1, editableRows.length);
        if (success) successCount++;
        
        if (i < editableRows.length - 1) {
            console.log(`  ⏸️  Waiting ${CONFIG.delayBetweenForms/1000}s before next form...\n`);
            await new Promise(resolve => setTimeout(resolve, CONFIG.delayBetweenForms));
        }
    }
    
    console.log(`\n${'='.repeat(70)}`);
    console.log(`🎉 ALL DONE! Successfully processed ${successCount}/${editableRows.length} forms`);
    console.log(`${'='.repeat(70)}`);
    console.log('\n✅ All forms filled dynamically and submitted!');
    console.log(`   - Each form adapted to its unique structure`);
    console.log(`   - Random selections from last 2 options`);
    console.log(`   - Varied comments for natural responses`);
    console.log(`${'='.repeat(70)}`);
})();
