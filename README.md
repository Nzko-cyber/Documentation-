# Documentation Site

A modern, responsive documentation website built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Clean, professional documentation layout
- Responsive design for mobile and desktop
- Sidebar navigation with nested items
- Syntax-highlighted code blocks
- Built with modern React and TypeScript
- Fast development with Vite
- Styled with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Building for Production

Build the site:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
docs-site/
├── src/
│   ├── components/
│   │   ├── Header.tsx      # Top navigation header
│   │   ├── Sidebar.tsx     # Left sidebar navigation
│   │   ├── Content.tsx     # Main content area
│   │   └── Layout.tsx      # Main layout wrapper
│   ├── styles/
│   │   └── index.css       # Global styles and Tailwind
│   ├── App.tsx             # Main app component
│   └── main.tsx            # App entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Customization

### Adding Content

Edit `src/components/Content.tsx` to add or modify documentation content. The component uses standard HTML/React with Tailwind CSS classes for styling.

### Navigation

Update the `navItems` array in `src/components/Sidebar.tsx` to modify the navigation structure.

### Styling

The site uses Tailwind CSS for styling. You can:

- Modify colors in `tailwind.config.js`
- Add custom styles in `src/styles/index.css`
- Use Tailwind utility classes in components

### Header

Customize the header navigation and branding in `src/components/Header.tsx`.

## Tech Stack

- **React 18.3.1** - UI framework
- **TypeScript 5.3.3** - Type safety
- **Vite 5.1.0** - Build tool and dev server
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **React Router 6.22.0** - Client-side routing (ready to use)

## License

MIT
