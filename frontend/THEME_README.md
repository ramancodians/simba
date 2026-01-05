# Simba Beer Frontend Theme Implementation

## Overview
This frontend has been updated to match the Simba Beer brand identity, including colors, typography, and design language extracted from https://simbabeer.com/ and the brand manual PDF.

## Theme Configuration

### DaisyUI Custom Theme
The custom "simba" theme has been configured in `tailwind.config.js` with the following color mappings:

- **Primary**: `#EE202E` (Simba Red) - Main brand color
- **Secondary**: `#FFCF01` (Simba Yellow) - Supporting brand color
- **Accent**: `#00AAAB` (Simba Teal) - Accent elements
- **Base Colors**: White backgrounds with Simba Beige (`#DAC1A4`) for alternates
- **Info**: `#00BDCD` (Simba Light Blue)
- **Success**: `#00AAAB` (Simba Teal)
- **Warning**: `#FFCF01` (Simba Yellow)
- **Error**: `#EE202E` (Simba Red)

### Brand Colors
All Simba brand colors are available as Tailwind utilities:
- `bg-simba-red`, `text-simba-red`
- `bg-simba-yellow`, `text-simba-yellow`
- `bg-simba-beige`, `text-simba-beige`
- `bg-simba-teal`, `text-simba-teal`
- `bg-simba-light-blue`, `text-simba-light-blue`
- `bg-simba-deep-blue`, `text-simba-deep-blue`

## Typography

### Font Families
Two primary font families are used:

1. **Druk Wide** (`font-druk`)
   - Used for titles, headings, and brand statements
   - Always uppercase with increased letter-spacing
   - Weights: Medium (500), Bold (700)
   - Fallback: 'Impact', 'Arial Black', sans-serif

2. **Stolzl** (`font-stolzl`)
   - Used for body text, paragraphs, and copy
   - Weights: Thin (100), Light (300), Book (350), Regular (400), Medium (500), Bold (700)
   - Fallback: 'Helvetica Neue', 'Arial', sans-serif

### Font Files Required
Place the following font files in `src/assets/fonts/`:

**Druk Wide:**
- DrukWide-Medium.woff2
- DrukWide-MediumItalic.woff2
- DrukWide-Bold.woff2
- DrukWide-BoldItalic.woff2

**Stolzl:**
- Stolzl-Thin.woff2
- Stolzl-Light.woff2
- Stolzl-Book.woff2
- Stolzl-Regular.woff2
- Stolzl-Medium.woff2
- Stolzl-Bold.woff2

*Note: Font files are commercial and must be purchased separately. Links provided in `src/assets/fonts.css`*

## Custom Components

### Buttons
- `.btn-simba` - Primary button with Simba Red background
- `.btn-simba-secondary` - Secondary button with Simba Yellow background

### Cards
- `.card-simba` - Card with Simba Red border accent

### Badges
- `.badge-simba` - Badge with Simba Red background

### Text Utilities
- `.text-brand` - Simba Red text with Druk Wide font
- `.heading-brand` - Brand heading style
- `.link-simba` - Simba Red links with hover effects

### Background Utilities
- `.bg-gradient-simba` - Red to Yellow gradient
- `.bg-gradient-simba-dark` - Black to Red gradient
- `.text-shadow-simba` - Text shadow for enhanced readability

## Logo Assets

### Required Downloads
Download and place in `src/assets/images/`:
- **Main Logo**: https://simbabeer.com/public/images/new-logo.png
- **Uproar Logo**: https://simbabeer.com/public/images/uproar/logo.png
- **Bottle Images**: https://simbabeer.com/public/images/bottles/

### Logo Usage Guidelines
From the brand manual:
- Primary logo on white background for digital partnerships and social media
- Primary logo on black background for dark themes
- Secondary logo for production assets and physical collaterals
- Merch logo variants available

## Brand Voice & Messaging

### Taglines
- "Finely crafted beer"
- "Made by beer lovers who truly value the craft"
- "Roar For More"
- "Born to Roar"

### Core Message
"We believe brewing great beer is an art, not a formula. We've spent months getting the finest ingredients and perfecting the flavor."

## Implementation Details

### Files Modified
1. **tailwind.config.js** - Added custom Simba theme and extended color palette
2. **index.html** - Set data-theme="simba" and updated title/meta
3. **src/index.css** - Imported fonts, added custom components and utilities
4. **src/App.tsx** - Updated navigation with brand styling and footer with social links
5. **src/pages/Home.tsx** - Complete redesign with hero, features, and CTA sections
6. **src/pages/About.tsx** - Brand story, values, and contact information

### New Files Created
1. **src/assets/fonts.css** - Font-face declarations for brand fonts
2. **src/assets/README.md** - Brand assets documentation
3. **src/assets/fonts/** - Directory for font files (to be populated)
4. **src/assets/images/** - Directory for logos and images (to be populated)

## Usage Examples

### Using Brand Colors
```tsx
<div className="bg-simba-red text-white">
  <h1 className="font-druk">Finely Crafted Beer</h1>
</div>
```

### Using Custom Buttons
```tsx
<button className="btn-simba">Primary Action</button>
<button className="btn-simba-secondary">Secondary Action</button>
```

### Using Brand Typography
```tsx
<h1 className="font-druk uppercase text-simba-red">Heading</h1>
<p className="font-stolzl">Body text content</p>
```

### Using Gradient Backgrounds
```tsx
<div className="bg-gradient-simba p-12">
  <h2 className="text-white font-druk">Gradient Section</h2>
</div>
```

## Social Media Links
- Instagram: https://instagram.com/roarwithsimba
- Facebook: https://facebook.com/roarwithsimba
- Twitter: https://twitter.com/RoarwithSimba
- LinkedIn: https://www.linkedin.com/company/roarwithsimba
- Merch Store: https://merch.simbabeer.com/

## Next Steps

1. **Purchase and Add Fonts**
   - Acquire Druk Wide and Stolzl font families
   - Place .woff2 files in `src/assets/fonts/`

2. **Download Logo Assets**
   - Save Simba logos to `src/assets/images/`
   - Update image imports in components

3. **Add Favicon**
   - Replace `/vite.svg` with Simba Beer favicon
   - Update reference in `index.html`

4. **Additional Pages**
   - Beers catalog page
   - Events/Uproar page
   - Media gallery
   - Contact form

5. **Enhancements**
   - Add animations for brand elements
   - Implement dark mode variant
   - Add loading states with brand colors
   - Create reusable component library

## Development

### Running the Project
```bash
cd frontend
npm install
npm run dev
```

### Building for Production
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## Brand Compliance
All design elements follow the Simba Beer Brand Manual guidelines:
- Primary colors used consistently
- Typography hierarchy maintained
- Logo usage guidelines followed
- Brand voice reflected in copy
- Responsive design principles applied

For questions about brand usage, refer to `design_ref/design.pdf` or contact the Simba Beer marketing team.
