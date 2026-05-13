# 🍝 Trattoria Bella

A stunning, fully animated 3D Italian restaurant website featuring:
- **Floating 3D pasta** rendered with Three.js
- **Smooth parallax animations** powered by GSAP
- **Elegant serif + modern sans-serif** typography
- **High-conversion reservation form**
- **Responsive design** for all devices
- **Split-screen 3D aesthetic** throughout

## 🎨 Design Direction

- **Colors:** Deep tomato reds (`#C41E3A`), basil greens (`#2D5016`), warm pasta golds (`#D4A574`), balanced with clean white (`#FAFAFA`) and dark charcoal (`#1A1A1A`)
- **Typography:** Playfair Display (serif) + Inter (sans-serif)
- **Style:** High-quality 3D food renders, smooth parallax animations, elegant mixed typography

## 📁 Project Structure

```
trattoria-3d/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles, animations, responsive design
├── js/
│   ├── three-scene.js  # Three.js 3D floating pasta scene
│   └── main.js         # GSAP animations, interactions, form handling
└── README.md           # This file
```

## 🚀 Quick Start

1. **Clone or download** this repository
2. **Open `index.html`** in any modern browser
3. **No build step required** — pure HTML/CSS/JS

## 🌐 Deployment

### GitHub Pages
1. Push this repository to GitHub
2. Go to **Settings > Pages**
3. Select **Deploy from a branch** → `main` → `/ (root)`
4. Your site will be live at `https://yourusername.github.io/trattoria-3d/`

### Netlify
1. Drag and drop the `trattoria-3d` folder into [Netlify Drop](https://app.netlify.com/drop)
2. Instant deployment with HTTPS

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory

## ✨ Features

### 1. Hero/Landing Page
- Floating 3D pasta swirl with tomato sauce drops and basil leaves
- Interactive mouse-controlled rotation
- Floating parmesan particles
- Animated statistics counter
- Smooth scroll indicator

### 2. Menu/Signature Dishes
- 3D tilt-effect cards on hover
- High-quality Unsplash food photography
- Chef's picks, seasonal items, and premium dishes
- Rating and prep time metadata

### 3. Our Story
- Parallax background with Italian kitchen imagery
- Animated feature list with icons
- Staggered image grid with hover effects
- Heritage storytelling layout

### 4. Reservation/Order Page
- Clean, high-conversion form design
- Real-time validation
- Success modal with celebration animation
- Contact information with icons

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Three.js** | 3D floating pasta scene |
| **GSAP + ScrollTrigger** | Scroll animations & parallax |
| **CSS Custom Properties** | Dynamic theming |
| **Intersection Observer** | Performance-optimized animations |
| **Vanilla JS** | Form handling & interactions |

## 📱 Responsive Breakpoints

- **Desktop:** 1400px+ (full split-screen layout)
- **Tablet:** 1024px (stacked layout, 2-column menu)
- **Mobile:** 768px (single column, hamburger menu)
- **Small Mobile:** 480px (compact padding, full-width buttons)

## 🎭 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Customization

### Changing Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --tomato: #C41E3A;      /* Primary brand color */
    --basil: #2D5016;       /* Secondary accent */
    --pasta-gold: #D4A574;  /* Highlight color */
    --charcoal: #1A1A1A;    /* Dark text */
    --white: #FAFAFA;       /* Background */
}
```

### Changing Images
Replace Unsplash URLs in `index.html` with your own images:
```html
<img src="https://your-image-url.jpg" alt="Description">
```

### Adding Menu Items
Duplicate a `.menu-card` block in the menu section and update content.

## 📄 License

MIT License — feel free to use for personal or commercial projects.

---

Made with ❤️ and 🍝 for the love of Italian cuisine.
