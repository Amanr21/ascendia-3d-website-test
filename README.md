# Ascendia – Design to Interactive Webpage (3D Website Developer Test)

This project was developed as part of the **3D Website Developer selection test**.  
It converts the provided Figma design into a fully responsive and interactive webpage and demonstrates iframe-based communication to simulate interaction with a 3D model.

---

## Features

- Responsive layout for desktop and mobile
- Pixel-aligned implementation from Figma
- Clean semantic HTML and CSS structure
- Custom font integration
- Accordion (FAQ-style dropdown)
- Simulated 3D model using iframe
- Color change interaction using iframe communication

---

## Tech Stack

- HTML5  
- CSS3 (Flexbox, Grid, Media Queries)  
- Vanilla JavaScript  
- iframe + window.postMessage  

No external frameworks or libraries were used.

---

## Project Structure

Tulfa Test Project/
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

## How to Run the Project

### Option 1: Run Locally
1. Download or clone the repository
2. Open the project folder
3. Open `index.html` in any modern browser

---

### Option 2: Run Using Live Server (Recommended)
1. Open the project in VS Code
2. Install the **Live Server** extension
3. Right-click on `index.html` and select **Open with Live Server**

Using Live Server is recommended to ensure iframe communication works correctly.

---

## Responsive Design

- Desktop layout matches the provided Figma design
- Mobile layout adapts using CSS media queries
- Typography and spacing adjust for smaller screens
- Images scale correctly without breaking the layout

---

## Iframe Communication (3D Model Simulation)

The iframe represents a dummy 3D model viewer.  
Communication between the main page and the iframe is implemented using `window.postMessage`.

### How It Works

1. A **Change Color** button on the main page triggers a JavaScript event
2. The parent page sends a message to the iframe with configuration data

Example message:

{
type: "CONFIG_UPDATE",
color: "red"
}


3. The iframe listens for incoming messages and applies the color change to the dummy model
4. The iframe sends a response back to the parent page after applying the update
5. The parent page logs the response in the browser console

---

## Key Highlights

- Clean and maintainable code structure
- Proper use of iframe communication
- Scalable logic suitable for real 3D integrations
- No console errors
- Interview-ready implementation

---

## Notes

- The iframe acts as a placeholder for a real 3D model viewer
- The communication logic can be extended for real-world 3D tools
- Focus is on layout accuracy, responsiveness, and interaction

---

## Author

Ascendia – 3D Website Developer Test Submission
