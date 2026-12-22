# Nile Tech Solutions & Consulting — Website

A complete, modern, responsive, bilingual (English / Arabic) static website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **Nile Tech Solutions & Consulting**.

## Folder Structure

```text
Nile-Tech-Website/
├── index.html   # Semantic HTML structure and SEO metadata
├── style.css    # Navy Blue, Cyan & White design system with LTR/RTL support
├── script.js    # EN/AR language switcher, mobile menu, animations, form validation
└── README.md    # Setup and editing instructions
```

## How to Open Locally

1. Unzip `Nile-Tech-Website.zip`.
2. Open the `Nile-Tech-Website` folder.
3. Double-click `index.html` to open it directly in **Google Chrome** (or any modern browser).
4. To edit the code, open the `Nile-Tech-Website` folder in **Visual Studio Code**.

## Features Included

- **Bilingual EN / AR Switcher:** English is the default language; switching to Arabic updates all text, navigation, headings, buttons, and placeholders, and switches the layout to **RTL**.
- **Responsive Navigation:** Includes a working mobile hamburger menu.
- **No Backend Required:** Runs cleanly from local files and loads fast.
- **Honest Placeholders:** No fabricated clients, completed projects, testimonials, statistics, phone numbers, emails, or social accounts.

## Connecting the Contact Form

The contact form currently validates inputs on the front end only. To receive actual messages, connect `<form id="contactForm">` in `index.html` and the submit handler in `script.js` to an email service or backend, such as:

- **Formspree**
- **EmailJS**
- **Web3Forms**
- A custom backend API endpoint
