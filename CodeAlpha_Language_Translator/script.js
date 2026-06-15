document.addEventListener('DOMContentLoaded', () => {
    // Select DOM elements
    const sourceText = document.getElementById('source-text');
    const targetText = document.getElementById('target-text');
    const sourceLang = document.getElementById('source-lang');
    const targetLang = document.getElementById('target-lang');
    const translateBtn = document.getElementById('translate-btn');
    const swapBtn = document.getElementById('swap-languages');
    const charCounter = document.getElementById('char-counter');
    const loader = document.getElementById('loader');
    
    // Utilities
    const clearSourceBtn = document.getElementById('clear-source');
    const speakSourceBtn = document.getElementById('speak-source');
    const copyTargetBtn = document.getElementById('copy-target');
    const speakTargetBtn = document.getElementById('speak-target');

    // Update character counter
    sourceText.addEventListener('input', () => {
        const count = sourceText.value.length;
        charCounter.textContent = `${count} / 2000`;
    });

    // Clear source text
    clearSourceBtn.addEventListener('click', () => {
        sourceText.value = '';
        targetText.value = '';
        charCounter.textContent = '0 / 2000';
        window.speechSynthesis.cancel(); // Stop any reading speech
    });

    // Copy translated text to clipboard
    copyTargetBtn.addEventListener('click', () => {
        const text = targetText.value;
        if (!text || text === 'Translation will appear here...') return;

        navigator.clipboard.writeText(text).then(() => {
            copyTargetBtn.classList.add('show-tooltip');
            setTimeout(() => {
                copyTargetBtn.classList.remove('show-tooltip');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    });

    // Text-to-speech for Source Text
    speakSourceBtn.addEventListener('click', () => {
        const text = sourceText.value;
        if (!text) return;
        speakText(text, sourceLang.value);
    });

    // Text-to-speech for Target Text
    speakTargetBtn.addEventListener('click', () => {
        const text = targetText.value;
        if (!text || text === 'Translation will appear here...') return;
        speakText(text, targetLang.value);
    });

    // Swap Languages Functionality
    swapBtn.addEventListener('click', () => {
        // Swap select values
        const tempLang = sourceLang.value;
        sourceLang.value = targetLang.value;
        targetLang.value = tempLang;

        // Swap textarea values
        const tempText = sourceText.value;
        sourceText.value = targetText.value;
        targetText.value = tempText;

        // Trigger character counter update
        const count = sourceText.value.length;
        charCounter.textContent = `${count} / 2000`;
    });

    // Perform Translation
    async function translate() {
        const text = sourceText.value.trim();
        const from = sourceLang.value;
        const to = targetLang.value;

        if (!text) {
            targetText.value = '';
            return;
        }

        // Show Loader
        loader.classList.add('active');

        try {
            // MyMemory Translation API
            // URL format: https://api.mymemory.translated.net/get?q=HelloWorld!&langpair=en|it
            const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`;
            
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error('API Request failed.');
            }
            
            const data = await response.json();
            
            if (data.responseData) {
                targetText.value = data.responseData.translatedText;
            } else {
                targetText.value = 'Error parsing translation response.';
            }
        } catch (error) {
            console.error('Translation Error: ', error);
            targetText.value = 'Translation failed. Please check your network connection and try again.';
        } finally {
            // Hide Loader
            loader.classList.remove('active');
        }
    }

    // Bind translate action to button click
    translateBtn.addEventListener('click', translate);

    // Also support translation when user hits Ctrl+Enter inside the textarea
    sourceText.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            e.preventDefault();
            translate();
        }
    });

    // Helper function for Speech Synthesis (TTS)
    function speakText(text, langCode) {
        // Stop any running speech synthesis
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = langCode;

        // Optionally, select a matching voice if available in the browser
        const voices = window.speechSynthesis.getVoices();
        const matchingVoice = voices.find(voice => voice.lang.startsWith(langCode));
        if (matchingVoice) {
            utterance.voice = matchingVoice;
        }

        window.speechSynthesis.speak(utterance);
    }
    
    // Ensure voices are loaded (specifically for Chrome/Safari compatibility)
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => {
            // Can pre-load voices here if needed
        };
    }
});
