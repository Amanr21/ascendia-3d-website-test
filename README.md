# Ascendia – Design to Interactive Webpage

This project is a responsive webpage built as part of the **3D Website Developer Test**.  
It converts a provided Figma design into a fully functional webpage and demonstrates
iframe-based communication to simulate interaction with a 3D model viewer.

---

## 🛠 Tech Stack

- HTML5
- CSS3 (Flexbox, Grid, Responsive Design)
- Vanilla JavaScript
- iframe + `window.postMessage`

---

## 📂 Project Structure

project-root/
│
├── index.html
├── styles.css
├── script.js
├── iframe.html
├── README.md
│
└── assets/
├── images/
└── font/



---

## ▶️ How to Run the Project

### Option 1: Run locally (recommended)

1. Download or clone the repository
2. Open the project folder
3. Double-click `index.html`

The project will open in your default browser.

---

### Option 2: Using Live Server (VS Code)

1. Open the folder in VS Code
2. Install **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**

This is recommended to ensure iframe communication works correctly.

---

## 🖥 Responsive Design

- Desktop and mobile layouts are implemented based on the provided Figma design
- Layout adapts using CSS media queries
- Images and content scale correctly across screen sizes

---

## 🔗 Iframe Communication (3D Model Simulation)

The iframe represents a **dummy 3D viewer** and communicates with the main page using
`window.postMessage`.
