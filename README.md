
A modern, responsive landing page, built with HTML, CSS, and JavaScript.

## Code Explanation

This project is a static landing page built with vanilla HTML, CSS, and JavaScript without any frameworks or dependencies. The HTML (`index.html`) uses semantic markup with clearly structured sections for features, nutrition stats, health benefits, and prebiotics information. Each section uses shared utility classes (`.heading-primary` for headings, `.text-content` for body text) to maintain consistent typography throughout the page.

The CSS (`css/styles.css`) follows a modular approach using CSS custom properties (variables) defined in `:root` for colors, fonts, spacing, and shadows. This makes theming and maintenance straightforward. The stylesheet uses a mobile-first responsive design with two breakpoints: 1024px for tablets and 768px for mobile devices. Grid and Flexbox layouts are used for all section arrangements, ensuring proper alignment and spacing across all screen sizes.

The JavaScript (`js/main.js`) is minimal and focused on a single interactive feature: the image comparison slider. This slider allows users to drag a handle to compare two images (fresh ingredients vs. dog food kibble) in the hero section. The implementation supports both mouse and touch events for cross-device compatibility.

## Project Structure

```
gemmCommerce/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All styles with CSS variables
├── js/
│   └── main.js             # Image comparison slider functionality
├── assets/
│   └── images/
│       ├── payments/       # Payment method icons
│       ├── food-updated.png
│       ├── Dog-food.png
│       ├── Single-dog.png
│       ├── Dual-dog.png
│       └── Dog-food-last.png
└── README.md
```
