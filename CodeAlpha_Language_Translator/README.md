# CodeAlpha - AI Language Translation Tool

A sleek, modern, glassmorphic translation tool built with HTML, Vanilla CSS, and JavaScript. This project was developed as part of the Artificial Intelligence Internship at **CodeAlpha** (Task 1).

It leverages the public **MyMemory Translation API** for translating text in real-time across 15+ major languages, integrates the browser's native **SpeechSynthesis API** for text-to-speech feedback, and features a polished, responsive user interface designed with high-end dark mode aesthetics.

---

## 🌟 Key Features

- **Real-Time Translation**: Instantly translate text into Spanish, French, German, Chinese, Japanese, Arabic, and more.
- **Text-to-Speech (Audio Playback)**: Listen to the correct pronunciation of both the source and translated text using standard browser speech synthesis.
- **Language Swapping**: Switch the source and target languages instantly along with their contents using the swap button.
- **Copy to Clipboard**: Easily copy the translated output with a visual tooltip confirmation.
- **Character Counter**: Keep track of the input size (capped at 2000 characters).
- **Responsive Premium UI**: Glassmorphic styling, custom scrollbars, glowing backdrops, and active micro-interactions.

---

## 📂 Project Structure

```text
CodeAlpha_Language_Translator/
│
├── index.html       # Web page structure and layout
├── style.css        # Custom styling, fonts, and dark mode glassmorphism
├── script.js       # Asynchronous translation API call & text-to-speech logic
└── README.md        # Project documentation
```

---

## 🚀 Setup & Execution Instructions

This project runs entirely on the client-side, meaning **no server installations or API keys are required** to start.

### Method 1: Open Directly in Browser (Easiest)
1. Open the project folder in **VS Code**.
2. Locate the `index.html` file in the file explorer.
3. Right-click on `index.html` and select **Open with Live Server** (if you have the *Live Server* extension installed) or simply double-click the file in your system file manager to open it in Google Chrome, Microsoft Edge, or Firefox.

### Method 2: VS Code Live Server Extension (Recommended)
1. In VS Code, search for the extension **Live Server** by Ritwick Dey and install it.
2. Click the **Go Live** button at the bottom-right corner of VS Code to launch a live development server.

---

## ⚙️ How It Works (Technical Overview)

1. **Translation API**: When the "Translate Text" button is clicked (or `Ctrl + Enter` is pressed), the app sends an asynchronous `fetch` request to the MyMemory translation endpoint:
   ```javascript
   const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`;
   ```
   The loader spinner is toggled visible while waiting for the JSON response containing the translated text.

2. **Text-To-Speech (TTS)**: The browser's native `SpeechSynthesisUtterance` interface is instantiated with the language code corresponding to the selected dropdown option. The browser queries the system's text-to-speech voices to play clean pronunciations.

---

## 📝 Submission Checklist for CodeAlpha

1. **GitHub Repository**: Create a new public repository on GitHub named exactly `CodeAlpha_Language_Translator`.
2. **Push Code**: Push these project files (`index.html`, `style.css`, `script.js`, `README.md`) to your main branch.
3. **LinkedIn Status**: Post a screen-recording video explaining how your code works and demonstrating translations, tagging `@CodeAlpha` and linking your GitHub repository.
4. **Form Submission**: Copy your GitHub repository link and submit it using the submission form provided in your CodeAlpha WhatsApp group.
