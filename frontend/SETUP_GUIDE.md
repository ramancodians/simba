# Simba Beer Theme - Quick Setup Guide

## ✅ Completed Implementation

The frontend has been successfully updated with Simba Beer branding:

### 🎨 Theme Features
- ✅ Custom DaisyUI "simba" theme configured
- ✅ Brand colors: Red (#EE202E), Yellow (#FFCF01), Beige (#DAC1A4), Teal (#00AAAB)
- ✅ Typography setup: Druk Wide (headings) & Stolzl (body text)
- ✅ Custom components: buttons, cards, badges, gradients
- ✅ Responsive navigation with brand styling
- ✅ Footer with social media links
- ✅ Updated Home and About pages with brand content

### 📁 Project Structure
```
frontend/
├── src/
│   ├── assets/
│   │   ├── fonts/          # Place font files here
│   │   ├── images/         # Place logos here
│   │   ├── fonts.css       # Font declarations
│   │   └── README.md       # Brand assets guide
│   ├── pages/
│   │   ├── Home.tsx        # Updated hero & features
│   │   └── About.tsx       # Brand story & values
│   ├── App.tsx             # Navigation & footer
│   └── index.css           # Theme styles
├── design_ref/
│   ├── design.pdf          # Brand manual
│   └── design.txt          # Extracted text
├── tailwind.config.js      # DaisyUI theme config
├── index.html              # Updated title & theme
└── THEME_README.md         # Complete documentation
```

## 🚀 Getting Started

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. View the Application
Open your browser to the URL shown (typically http://localhost:4000)

## 📥 Next Steps (Optional)

### Add Brand Fonts (For Production)
1. Purchase fonts:
   - **Druk Wide**: https://commercialtype.com/catalog/druk/druk_wide
   - **Stolzl**: https://www.myfonts.com/fonts/latinotype/stolzl/

2. Place .woff2 files in `src/assets/fonts/`:
   - DrukWide-Medium.woff2
   - DrukWide-Bold.woff2
   - Stolzl-Regular.woff2
   - Stolzl-Bold.woff2
   - (and other weights as needed)

*Note: The app uses fallback fonts (Impact, Arial) until brand fonts are added.*

### Download Logo Assets
```bash
# From frontend directory
curl -o src/assets/images/logo-red.png https://simbabeer.com/public/images/new-logo.png
curl -o src/assets/images/logo-uproar.png https://simbabeer.com/public/images/uproar/logo.png
```

Or download manually and place in `src/assets/images/`

## 🎨 Using the Theme

### Brand Colors in Components
```tsx
// Primary button with Simba Red
<button className="btn-simba">Click Me</button>

// Yellow secondary button
<button className="btn-simba-secondary">Learn More</button>

// Brand heading
<h1 className="font-druk text-simba-red uppercase">Heading</h1>

// Body text
<p className="font-stolzl">Body text content here</p>

// Gradient background
<div className="bg-gradient-simba">Content</div>
```

### Available Custom Classes
- **Buttons**: `.btn-simba`, `.btn-simba-secondary`
- **Cards**: `.card-simba`
- **Badges**: `.badge-simba`
- **Text**: `.text-brand`, `.heading-brand`, `.link-simba`
- **Backgrounds**: `.bg-gradient-simba`, `.bg-gradient-simba-dark`
- **Utilities**: `.text-shadow-simba`

### DaisyUI Components
All DaisyUI components automatically use the Simba theme colors:
```tsx
<button className="btn btn-primary">Primary (Red)</button>
<button className="btn btn-secondary">Secondary (Yellow)</button>
<button className="btn btn-accent">Accent (Teal)</button>
```

## 📚 Documentation

- **THEME_README.md** - Complete theme documentation
- **src/assets/README.md** - Brand assets guide
- **design_ref/design.txt** - Brand manual text
- **tailwind.config.js** - Theme configuration

## 🌐 Brand Resources

- Website: https://simbabeer.com/
- Instagram: https://instagram.com/roarwithsimba
- Merch Store: https://merch.simbabeer.com/
- Brand Manual: `design_ref/design.pdf`

## 🛠️ Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## ✨ Features Implemented

### Navigation
- Black navbar with Simba Red border accent
- Brand name with Druk Wide font
- Links to Home, About, Merch, and Instagram
- Hover effects with Simba Yellow

### Home Page
- Hero section with gradient background
- "Finely Crafted Beer" tagline
- Feature cards highlighting brand values
- Call-to-action section with Instagram link
- Emoji icons for visual appeal

### About Page
- Brand story and mission statement
- Core values displayed in branded cards
- Technology stack section
- Contact CTA with links to merch and social media

### Footer
- Simba Beer branding
- Tagline and copyright
- Social media icon links (Instagram, Facebook, Twitter)
- Consistent styling with navigation

## 🎯 Brand Voice

All content follows Simba Beer's brand voice:
- **Tagline**: "Finely crafted beer"
- **Mission**: "Made by beer lovers who truly value the craft"
- **Philosophy**: "We believe brewing great beer is an art, not a formula"
- **Call to Action**: "Roar For More"

## 💡 Tips

1. **Fonts**: The app works with fallback fonts until brand fonts are added
2. **Colors**: Use Tailwind utilities like `bg-simba-red` for consistency
3. **Typography**: Use `font-druk` for headings, `font-stolzl` for body text
4. **Components**: Extend existing custom classes or create new ones in `index.css`
5. **Theme**: Modify `tailwind.config.js` to adjust DaisyUI theme colors

## 🐛 Troubleshooting

### Fonts not loading?
1. Check that font files are in `src/assets/fonts/`
2. Verify file names match those in `fonts.css`
3. Clear browser cache and reload

### Colors not working?
1. Ensure `data-theme="simba"` is set in `index.html`
2. Check `tailwind.config.js` for proper theme configuration
3. Restart dev server after config changes

### Build errors?
1. Run `npm install` to ensure all dependencies are installed
2. Run `npm run lint` to check for code issues
3. Check console for specific error messages

## 📧 Support

For questions about:
- **Theme implementation**: See THEME_README.md
- **Brand guidelines**: See design_ref/design.pdf
- **Simba Beer brand**: Contact SONA BEVERAGES PVT. LTD.

---

**Built with**: Vite, React 18, TypeScript, Tailwind CSS, DaisyUI
**Theme**: Simba Beer Brand Identity
**Status**: ✅ Ready for development
