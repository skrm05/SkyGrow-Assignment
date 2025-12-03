# SkyGrow - Digital Marketing Agency Landing Page

## 📋 Assignment Overview
This project is a responsive, high-converting landing page for a fictional digital marketing agency named **"SkyGrow"**. It was developed as part of the **Prompt Engineering Intern** assignment to demonstrate the ability to generate clean, semantic code using AI tools.

**Live Demo:** [INSERT YOUR VERCEL LINK HERE]  
**Walkthrough Video:** [INSERT YOUR VIDEO LINK HERE]

---

## 🛠️ Tech Stack
* **Structure:** HTML5 (Semantic)
* **Styling:** Tailwind CSS (via CDN)
* **Interactivity:** Vanilla JavaScript (ES6)
* **Fonts:** Inter (Google Fonts)
* **Icons:** Heroicons (SVG)

---

## 🤖 Prompt Engineering Strategy
To ensure high-quality output and consistency, I used a **Modular Prompting Strategy** rather than a single massive prompt. This allowed for better control over the layout and reduced hallucinations.

### 1. The "Meta-Prompt" (Context Setting)
I started by defining the role and design system for the AI:
> "Act as a Senior Frontend Developer. Use Tailwind CSS, Mobile-First approach, and a Blue/White professional theme..."

### 2. Iterative Generation
I generated the website in specific blocks:
* **Block 1:** Navbar & Hero (Focus on layout and mobile toggle logic).
* **Block 2:** Services Grid (Focus on responsive grid classes).
* **Block 3:** Contact Form (Focus on validation and UI states).
* **Block 4:** Footer (Focus on spacing and alignment).

---

## 🚀 Key Features
* **Fully Responsive:** Works seamlessly on Mobile, Tablet, and Desktop.
* **Mobile Menu:** Custom JavaScript toggle with accessible ARIA attributes.
* **Form Validation:** Client-side validation for the Contact form (Name, Email, Subject).
* **Clean UI:** Generous whitespace, modern typography, and hover effects.

---

## ⚠️ Challenges & Solutions
During the generation process, I encountered two main issues which I manually resolved:

1.  **Mobile Menu Toggle:**
    * *Issue:* The AI generated the HTML structure for the menu but initially missed the specific event listener to toggle the `hidden` class.
    * *Solution:* I refined the prompt to specifically request a JavaScript function that toggles `aria-expanded` and the visibility of the menu.

2.  **Image Source:**
    * *Issue:* The AI suggested `source.unsplash.com` links, which are now deprecated.
    * *Solution:* I manually replaced the image source with a direct Unsplash URL to ensure high reliability.

---

## 📂 Project Structure
```text
/
├── index.html       # Main HTML structure
├── script.js        # Mobile menu logic & Form validation
└── README.md        # Project documentation
