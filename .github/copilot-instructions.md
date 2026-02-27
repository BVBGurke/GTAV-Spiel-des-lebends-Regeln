Workspace-specific Copilot instructions for the React Vite project.

## Project Setup
- React with Vite and JavaScript
- Dev server runs on http://localhost:5173/
- Production build output in `/dist` folder
- Fully responsive design: Mobile, Tablet, Desktop

## Development Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Structure
- `/src` - React components and application code
- `/src/components` - React components (RulesDisplay.jsx)
- `/src/styles` - CSS files (App.css, Rules.css)
- `/src/assets` - Static assets (Regeln.txt)
- `/public` - Static assets
- `/dist` - Production build output
- `vite.config.js` - Vite configuration

## Design System
- **Color Scheme**: GTA V dark theme (yellow, red, cyan, green)
- **Responsive**: Mobile-first approach
- **Breakpoints**: 
  - Mobile: < 480px
  - Tablet: 480px - 768px
  - Desktop: 768px+
  - Landscape: < 600px height

## Features
- Complete game rules (Spiel des Lebens - GTA V Edition)
- Fully responsive and mobile-optimized
- GTA V authentic design with effects
- Section navigation with emoji buttons
- Optimized for all devices

## Key Files
- `src/App.jsx` - Main app component with header
- `src/components/RulesDisplay.jsx` - Rules display logic
- `src/styles/App.css` - App styling including responsive
- `src/styles/Rules.css` - Rules component styling
- `src/index.css` - Global styles with GTA V color system
